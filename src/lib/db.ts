import "server-only";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";

export type EnquiryType = "consultation" | "purchase" | "general";
export type EnquiryStatus = "new" | "contacted" | "confirmed" | "closed";

export const ENQUIRY_STATUSES: EnquiryStatus[] = ["new", "contacted", "confirmed", "closed"];
export const ENQUIRY_TYPES: EnquiryType[] = ["consultation", "purchase", "general"];

export type Enquiry = {
  id: number;
  reference: string;
  type: EnquiryType;
  status: EnquiryStatus;
  name: string;
  phone: string;
  email: string | null;
  product: string | null;
  quantity: number | null;
  location: string | null;
  visit: string | null;
  preferred_time: string | null;
  message: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type NewEnquiry = {
  type: EnquiryType;
  name: string;
  phone: string;
  email?: string | null;
  product?: string | null;
  quantity?: number | null;
  location?: string | null;
  visit?: string | null;
  preferred_time?: string | null;
  message?: string | null;
};

const plain = <T,>(row: unknown) => ({ ...(row as object) }) as T;

const globalForDb = globalThis as unknown as { __dnaDb?: DatabaseSync };

function open(): DatabaseSync {
  if (globalForDb.__dnaDb) return globalForDb.__dnaDb;
  const file = process.env.DATABASE_PATH ?? path.join(process.cwd(), "data", "dna.sqlite");
  mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS enquiries (
      id             INTEGER PRIMARY KEY AUTOINCREMENT,
      reference      TEXT NOT NULL UNIQUE,
      type           TEXT NOT NULL CHECK (type IN ('consultation','purchase','general')),
      status         TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','confirmed','closed')),
      name           TEXT NOT NULL,
      phone          TEXT NOT NULL,
      email          TEXT,
      product        TEXT,
      quantity       INTEGER,
      location       TEXT,
      visit          TEXT,
      preferred_time TEXT,
      message        TEXT,
      notes          TEXT,
      created_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
      updated_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    );
    CREATE INDEX IF NOT EXISTS idx_enquiries_created ON enquiries (created_at DESC);
  `);
  globalForDb.__dnaDb = db;
  return db;
}

function makeReference(type: EnquiryType) {
  const prefix = { consultation: "CON", purchase: "ORD", general: "GEN" }[type];
  return `DNA-${prefix}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export function createEnquiry(input: NewEnquiry): Enquiry {
  const db = open();
  const reference = makeReference(input.type);
  const row = db
    .prepare(
      `INSERT INTO enquiries (reference, type, name, phone, email, product, quantity, location, visit, preferred_time, message)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *`,
    )
    .get(
      reference,
      input.type,
      input.name,
      input.phone,
      input.email ?? null,
      input.product ?? null,
      input.quantity ?? null,
      input.location ?? null,
      input.visit ?? null,
      input.preferred_time ?? null,
      input.message ?? null,
    );
  return plain<Enquiry>(row);
}

export function listEnquiries(filter: { type?: EnquiryType; status?: EnquiryStatus; q?: string } = {}): Enquiry[] {
  const where: string[] = [];
  const args: (string | number)[] = [];
  if (filter.type) {
    where.push("type = ?");
    args.push(filter.type);
  }
  if (filter.status) {
    where.push("status = ?");
    args.push(filter.status);
  }
  if (filter.q) {
    where.push("(name LIKE ? OR phone LIKE ? OR email LIKE ? OR reference LIKE ? OR message LIKE ?)");
    const like = `%${filter.q}%`;
    args.push(like, like, like, like, like);
  }
  const sql = `SELECT * FROM enquiries ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY created_at DESC LIMIT 500`;
  return open().prepare(sql).all(...args).map((r) => plain<Enquiry>(r));
}

export function enquiryStats() {
  const db = open();
  const rows = db.prepare(`SELECT type, status, COUNT(*) as n FROM enquiries GROUP BY type, status`).all() as {
    type: EnquiryType;
    status: EnquiryStatus;
    n: number;
  }[];
  const week = db
    .prepare(`SELECT COUNT(*) as n FROM enquiries WHERE created_at >= strftime('%Y-%m-%dT%H:%M:%fZ','now','-7 days')`)
    .get() as { n: number };
  const stats = {
    total: 0,
    new: 0,
    lastWeek: week.n,
    byType: { consultation: 0, purchase: 0, general: 0 } as Record<EnquiryType, number>,
    byStatus: { new: 0, contacted: 0, confirmed: 0, closed: 0 } as Record<EnquiryStatus, number>,
  };
  for (const r of rows) {
    stats.total += r.n;
    stats.byType[r.type] += r.n;
    stats.byStatus[r.status] += r.n;
  }
  stats.new = stats.byStatus.new;
  return stats;
}

export function updateEnquiry(id: number, patch: { status?: EnquiryStatus; notes?: string | null }) {
  const db = open();
  if (patch.status) db.prepare(`UPDATE enquiries SET status = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?`).run(patch.status, id);
  if (patch.notes !== undefined)
    db.prepare(`UPDATE enquiries SET notes = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?`).run(patch.notes, id);
}

export function deleteEnquiry(id: number) {
  open().prepare(`DELETE FROM enquiries WHERE id = ?`).run(id);
}
