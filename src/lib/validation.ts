import { z } from "zod";

const name = z.string().trim().min(2, "Please enter your full name").max(80);
const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9\s()-]{7,20}$/, "Enter a valid mobile / WhatsApp number");
const optionalEmail = z
  .union([z.literal(""), z.string().trim().email("Enter a valid email address")])
  .optional()
  .transform((v) => v || null);
const message = z
  .string()
  .trim()
  .max(1500, "Please keep your message under 1500 characters")
  .optional()
  .transform((v) => v || null);

export const purchaseSchema = z.object({
  name,
  phone,
  email: optionalEmail,
  product: z.enum(["avelyn-hair-oil", "avelyn-hair-care-duo"], { message: "Choose a product" }),
  quantity: z.coerce.number().int().min(1, "Minimum 1").max(20, "For bulk orders, please mention it in your message"),
  location: z.string().trim().min(3, "Enter your delivery city or PIN code").max(80),
  message,
});

export const consultationSchema = z.object({
  name,
  phone,
  email: optionalEmail,
  visit: z.enum(["first", "follow-up"]),
  preferredTime: z.enum(["morning", "afternoon", "evening", "flexible"]),
  message,
});

export const contactSchema = z.object({
  name,
  phone,
  email: optionalEmail,
  message: z.string().trim().min(5, "Please tell us a little more").max(1500),
});

export type FieldErrors = Partial<Record<string, string>>;

export type FormState =
  | { status: "idle" }
  | { status: "success"; reference: string }
  | { status: "error"; message: string; fieldErrors?: FieldErrors; values?: Record<string, string> };

export function flattenErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
