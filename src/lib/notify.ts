import "server-only";
import type { Enquiry } from "./db";
import { getProduct } from "./site";

/**
 * Optional email notification for new enquiries via Resend's HTTP API.
 * Set RESEND_API_KEY, NOTIFY_EMAIL_TO and NOTIFY_EMAIL_FROM to enable. Failures never block a submission.
 */
export async function notifyNewEnquiry(e: Enquiry) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL_TO;
  const from = process.env.NOTIFY_EMAIL_FROM;
  if (!key || !to || !from) return;

  const lines = [
    `Reference: ${e.reference}`,
    `Type: ${e.type}`,
    `Name: ${e.name}`,
    `Phone: ${e.phone}`,
    e.email && `Email: ${e.email}`,
    e.product && `Product: ${getProduct(e.product)?.name ?? e.product} × ${e.quantity}`,
    e.location && `Delivery: ${e.location}`,
    e.visit && `Visit: ${e.visit}`,
    e.preferred_time && `Preferred time: ${e.preferred_time}`,
    e.message && `\nMessage:\n${e.message}`,
  ].filter(Boolean);

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject: `New ${e.type} enquiry — ${e.reference}`, text: lines.join("\n") }),
      signal: AbortSignal.timeout(5000),
    });
  } catch (err) {
    console.error("[notify] failed to send enquiry email", err);
  }
}
