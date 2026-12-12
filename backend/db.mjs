import pg from "pg";
import { randomBytes } from "node:crypto";

export const TYPES = ["consultation", "purchase", "general"];
export const STATUSES = ["new", "contacted", "confirmed", "closed"];

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL must be set (a Postgres connection string).");
  process.exit(1);
}

const local = /@(localhost|127\.0\.0\.1)[:/]/.test(process.env.DATABASE_URL);
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: local ? false : { rejectUnauthorized: false },
  max: 5,
});

// Return timestamps as ISO strings and counts as numbers, matching the website's types.
pg.types.setTypeParser(1184, (v) => new Date(v).toISOString()); // timestamptz
pg.types.setTypeParser(20, Number); // bigint (COUNT)

export async function migrate() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS enquiries (
      id             SERIAL PRIMARY KEY,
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
      created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at     TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE INDEX IF NOT EXISTS idx_enquiries_created ON enquiries (created_at DESC);
  `);
}

function makeReference(type) {
  const prefix = { consultation: "CON", purchase: "ORD", general: "GEN" }[type];
  return `DNA-${prefix}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function createEnquiry(e) {
  const { rows } = await pool.query(
    `INSERT INTO enquiries (reference, type, name, phone, email, product, quantity, location, visit, preferred_time, message)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
    [makeReference(e.type), e.type, e.name, e.phone, e.email, e.product, e.quantity, e.location, e.visit, e.preferred_time, e.message],
  );
  return rows[0];
}

export async function listEnquiries({ type, status, q } = {}) {
  const where = [];
  const args = [];
  if (type) { args.push(type); where.push(`type = $${args.length}`); }
  if (status) { args.push(status); where.push(`status = $${args.length}`); }
  if (q) {
    args.push(`%${q}%`);
    const n = `$${args.length}`;
    where.push(`(name ILIKE ${n} OR phone ILIKE ${n} OR email ILIKE ${n} OR reference ILIKE ${n} OR message ILIKE ${n})`);
  }
  const { rows } = await pool.query(
    `SELECT * FROM enquiries ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY created_at DESC LIMIT 500`,
    args,
  );
  return rows;
}

export async function enquiryStats() {
  const [{ rows }, week] = await Promise.all([
    pool.query(`SELECT type, status, COUNT(*) AS n FROM enquiries GROUP BY type, status`),
    pool.query(`SELECT COUNT(*) AS n FROM enquiries WHERE created_at >= now() - interval '7 days'`),
  ]);
  const stats = {
    total: 0,
    new: 0,
    lastWeek: week.rows[0].n,
    byType: { consultation: 0, purchase: 0, general: 0 },
    byStatus: { new: 0, contacted: 0, confirmed: 0, closed: 0 },
  };
  for (const r of rows) {
    stats.total += r.n;
    stats.byType[r.type] += r.n;
    stats.byStatus[r.status] += r.n;
  }
  stats.new = stats.byStatus.new;
  return stats;
}

export async function updateEnquiry(id, patch) {
  if (patch.status) await pool.query(`UPDATE enquiries SET status = $1, updated_at = now() WHERE id = $2`, [patch.status, id]);
  if (patch.notes !== undefined) await pool.query(`UPDATE enquiries SET notes = $1, updated_at = now() WHERE id = $2`, [patch.notes, id]);
  const { rows } = await pool.query(`SELECT * FROM enquiries WHERE id = $1`, [id]);
  return rows[0];
}

export async function deleteEnquiry(id) {
  const { rowCount } = await pool.query(`DELETE FROM enquiries WHERE id = $1`, [id]);
  return rowCount > 0;
}
