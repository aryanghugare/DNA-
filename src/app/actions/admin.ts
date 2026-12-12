"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { deleteEnquiry, ENQUIRY_STATUSES, updateEnquiry, type EnquiryStatus } from "@/lib/db";
import { clearFailures, isLockedOut, recordFailure } from "@/lib/rate-limit";
import {
  createSessionToken,
  passwordMatches,
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
  verifySessionToken,
} from "@/lib/session";

async function requireAdmin() {
  const jar = await cookies();
  if (!(await verifySessionToken(jar.get(SESSION_COOKIE)?.value))) redirect("/admin/login");
}

export async function login(_prev: { error?: string }, formData: FormData): Promise<{ error?: string }> {
  if (!process.env.ADMIN_PASSWORD || !process.env.SESSION_SECRET) {
    return { error: "Admin access isn't configured. Set ADMIN_PASSWORD and SESSION_SECRET in your environment." };
  }
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const key = `login-fail:${ip}`;
  if (isLockedOut(key, 8)) {
    return { error: "Too many wrong passwords. For safety, please wait 15 minutes and try again." };
  }
  const password = String(formData.get("password") ?? "");
  if (!(await passwordMatches(password))) {
    recordFailure(key, 15 * 60 * 1000);
    return { error: "That password isn't right." };
  }
  clearFailures(key);

  (await cookies()).set(SESSION_COOKIE, await createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

export async function setStatus(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const status = String(formData.get("status")) as EnquiryStatus;
  if (!Number.isInteger(id) || !ENQUIRY_STATUSES.includes(status)) return;
  await updateEnquiry(id, { status });
  revalidatePath("/admin");
}

export async function saveNotes(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const notes = String(formData.get("notes") ?? "").slice(0, 2000).trim();
  if (!Number.isInteger(id)) return;
  await updateEnquiry(id, { notes: notes || null });
  revalidatePath("/admin");
}

export async function removeEnquiry(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  await deleteEnquiry(id);
  revalidatePath("/admin");
}
