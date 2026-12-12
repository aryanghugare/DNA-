/**
 * DNA enquiries API. Plain node:http, no dependencies.
 * Every route except GET /health requires `Authorization: Bearer <API_KEY>`.
 * Only the website's server calls this API; browsers never talk to it directly.
 */
import http from "node:http";
import { timingSafeEqual } from "node:crypto";
import { createEnquiry, deleteEnquiry, enquiryStats, listEnquiries, migrate, STATUSES, TYPES, updateEnquiry } from "./db.mjs";

const PORT = Number(process.env.PORT ?? 4000);
const API_KEY = process.env.API_KEY ?? "";
if (API_KEY.length < 32) {
  console.error("API_KEY must be set to at least 32 characters.");
  process.exit(1);
}

const send = (res, status, body) => {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(body === undefined ? "" : JSON.stringify(body));
};

function authorised(req) {
  const given = Buffer.from((req.headers.authorization ?? "").replace(/^Bearer\s+/i, ""));
  const expected = Buffer.from(API_KEY);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

async function readJson(req) {
  let size = 0;
  const chunks = [];
  for await (const c of req) {
    size += c.length;
    if (size > 20_000) throw Object.assign(new Error("Body too large"), { status: 413 });
    chunks.push(c);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
  } catch {
    throw Object.assign(new Error("Invalid JSON"), { status: 400 });
  }
}

/* Defensive checks. The website validates in detail; this guards the database. */
const str = (v, max, required = false) => {
  if (v == null || v === "") {
    if (required) throw Object.assign(new Error("Missing field"), { status: 422 });
    return null;
  }
  if (typeof v !== "string" || v.length > max) throw Object.assign(new Error("Invalid field"), { status: 422 });
  return v.trim();
};

function cleanEnquiry(b) {
  if (!TYPES.includes(b.type)) throw Object.assign(new Error("Invalid type"), { status: 422 });
  const quantity = b.quantity == null ? null : Number(b.quantity);
  if (quantity !== null && (!Number.isInteger(quantity) || quantity < 1 || quantity > 20)) {
    throw Object.assign(new Error("Invalid quantity"), { status: 422 });
  }
  return {
    type: b.type,
    name: str(b.name, 80, true),
    phone: str(b.phone, 25, true),
    email: str(b.email, 120),
    product: str(b.product, 60),
    quantity,
    location: str(b.location, 80),
    visit: str(b.visit, 20),
    preferred_time: str(b.preferred_time, 20),
    message: str(b.message, 1500),
  };
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const parts = url.pathname.split("/").filter(Boolean);
  try {
    if (req.method === "GET" && url.pathname === "/health") return send(res, 200, { ok: true });
    if (!authorised(req)) return send(res, 401, { error: "Unauthorized" });

    if (parts[0] !== "enquiries") return send(res, 404, { error: "Not found" });

    // /enquiries
    if (parts.length === 1) {
      if (req.method === "POST") return send(res, 201, await createEnquiry(cleanEnquiry(await readJson(req))));
      if (req.method === "GET") {
        const type = url.searchParams.get("type");
        const status = url.searchParams.get("status");
        return send(res, 200, {
          enquiries: await listEnquiries({
            type: TYPES.includes(type) ? type : undefined,
            status: STATUSES.includes(status) ? status : undefined,
            q: url.searchParams.get("q")?.slice(0, 100) || undefined,
          }),
        });
      }
    }

    // /enquiries/stats
    if (parts.length === 2 && parts[1] === "stats" && req.method === "GET") return send(res, 200, await enquiryStats());

    // /enquiries/:id
    if (parts.length === 2) {
      const id = Number(parts[1]);
      if (!Number.isInteger(id) || id < 1) return send(res, 400, { error: "Invalid id" });
      if (req.method === "PATCH") {
        const b = await readJson(req);
        const patch = {};
        if (b.status !== undefined) {
          if (!STATUSES.includes(b.status)) return send(res, 422, { error: "Invalid status" });
          patch.status = b.status;
        }
        if (b.notes !== undefined) patch.notes = str(b.notes, 2000);
        const updated = await updateEnquiry(id, patch);
        return updated ? send(res, 200, updated) : send(res, 404, { error: "Not found" });
      }
      if (req.method === "DELETE") return (await deleteEnquiry(id)) ? send(res, 204) : send(res, 404, { error: "Not found" });
    }

    return send(res, 405, { error: "Method not allowed" });
  } catch (err) {
    if (!err.status) console.error(err);
    return send(res, err.status ?? 500, { error: err.status ? err.message : "Server error" });
  }
});

await migrate();
server.listen(PORT, () => console.log(`DNA backend listening on :${PORT}`));
