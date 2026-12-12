"use server";

import { headers } from "next/headers";
import { createEnquiry, type NewEnquiry } from "@/lib/db";
import { notifyNewEnquiry } from "@/lib/notify";
import { rateLimit } from "@/lib/rate-limit";
import {
  consultationSchema,
  contactSchema,
  flattenErrors,
  purchaseSchema,
  type FormState,
} from "@/lib/validation";
import type { z } from "zod";

async function clientKey() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
}

function formValues(formData: FormData) {
  const values: Record<string, string> = {};
  for (const [k, v] of formData.entries()) if (typeof v === "string" && !k.startsWith("$")) values[k] = v;
  return values;
}

async function handle<S extends z.ZodTypeAny>(
  schema: S,
  formData: FormData,
  toRecord: (data: z.infer<S>) => NewEnquiry,
): Promise<FormState> {
  const values = formValues(formData);

  // Honeypot: real visitors never see or fill this field.
  if (values.company) return { status: "success", reference: "DNA-THANKYOU" };

  if (!rateLimit(`enquiry:${await clientKey()}`)) {
    return {
      status: "error",
      message: "You've sent several enquiries in a short time. Please wait a few minutes and try again.",
      values,
    };
  }

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: flattenErrors(parsed.error),
      values,
    };
  }

  try {
    const enquiry = await createEnquiry(toRecord(parsed.data));
    await notifyNewEnquiry(enquiry);
    return { status: "success", reference: enquiry.reference };
  } catch (err) {
    console.error("[enquiry] failed to save", err);
    return { status: "error", message: "Something went wrong on our side. Please try again shortly.", values };
  }
}

export async function submitPurchaseEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  return handle(purchaseSchema, formData, (d) => ({ type: "purchase", ...d }));
}

export async function submitConsultationEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  return handle(consultationSchema, formData, ({ preferredTime, ...d }) => ({
    type: "consultation",
    preferred_time: preferredTime,
    ...d,
  }));
}

export async function submitContactEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  return handle(contactSchema, formData, (d) => ({ type: "general", ...d }));
}
