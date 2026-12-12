import { cookies } from "next/headers";
import { listEnquiries, ENQUIRY_STATUSES, ENQUIRY_TYPES, type EnquiryStatus, type EnquiryType } from "@/lib/db";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

/** GET /api/admin/enquiries?format=csv|json&type=&status=&q= — admin-only export. */
export async function GET(request: Request) {
  if (!(await verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value))) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const url = new URL(request.url);
  const type = url.searchParams.get("type") as EnquiryType | null;
  const status = url.searchParams.get("status") as EnquiryStatus | null;
  const rows = await listEnquiries({
    type: type && ENQUIRY_TYPES.includes(type) ? type : undefined,
    status: status && ENQUIRY_STATUSES.includes(status) ? status : undefined,
    q: url.searchParams.get("q") || undefined,
  });

  if (url.searchParams.get("format") !== "csv") return Response.json({ enquiries: rows });

  const cols = ["reference", "created_at", "type", "status", "name", "phone", "email", "product", "quantity", "location", "visit", "preferred_time", "message", "notes"] as const;
  const esc = (v: unknown) => {
    let s = v == null ? "" : String(v);
    if (/^[=@\t\r]/.test(s) || /^[+\-](?![\d\s()-]+$)/.test(s)) s = `'${s}`; // guard against CSV formula injection
    return `"${s.replace(/"/g, '""')}"`;
  };
  const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="dna-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
