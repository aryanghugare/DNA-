import "server-only";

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

export type EnquiryStats = {
  total: number;
  new: number;
  lastWeek: number;
  byType: Record<EnquiryType, number>;
  byStatus: Record<EnquiryStatus, number>;
};

/*
 * Enquiries are stored by the separate backend service (Render, see /backend).
 * Only this server talks to it, with a shared secret; browsers never see the key.
 */
async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const base = process.env.BACKEND_URL;
  const key = process.env.BACKEND_API_KEY;
  if (!base || !key) throw new Error("BACKEND_URL and BACKEND_API_KEY must be set.");
  const res = await fetch(`${base.replace(/\/$/, "")}${path}`, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(60_000), // a sleeping free Render service can take ~50s to wake
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...init.headers },
  });
  if (!res.ok) throw new Error(`Backend ${init.method ?? "GET"} ${path} failed: ${res.status}`);
  return (res.status === 204 ? undefined : await res.json()) as T;
}

export function createEnquiry(input: NewEnquiry) {
  return api<Enquiry>("/enquiries", { method: "POST", body: JSON.stringify(input) });
}

export async function listEnquiries(filter: { type?: EnquiryType; status?: EnquiryStatus; q?: string } = {}) {
  const qs = new URLSearchParams();
  if (filter.type) qs.set("type", filter.type);
  if (filter.status) qs.set("status", filter.status);
  if (filter.q) qs.set("q", filter.q);
  const { enquiries } = await api<{ enquiries: Enquiry[] }>(`/enquiries${qs.size ? `?${qs}` : ""}`);
  return enquiries;
}

export function enquiryStats() {
  return api<EnquiryStats>("/enquiries/stats");
}

export async function updateEnquiry(id: number, patch: { status?: EnquiryStatus; notes?: string | null }) {
  await api(`/enquiries/${id}`, { method: "PATCH", body: JSON.stringify(patch) });
}

export async function deleteEnquiry(id: number) {
  await api(`/enquiries/${id}`, { method: "DELETE" });
}
