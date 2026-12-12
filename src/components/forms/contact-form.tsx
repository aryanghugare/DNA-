"use client";

import { useActionState, useState } from "react";
import { submitContactEnquiry } from "@/app/actions/enquiry";
import type { FormState } from "@/lib/validation";
import { FormAlert, Honeypot, SubmitButton, SuccessCard, TextArea, TextField } from "./fields";

const initial: FormState = { status: "idle" };

export function ContactForm() {
  const [key, setKey] = useState(0);
  return <Inner key={key} onReset={() => setKey((k) => k + 1)} />;
}

function Inner({ onReset }: { onReset: () => void }) {
  const [state, action] = useActionState(submitContactEnquiry, initial);
  const v = state.status === "error" ? state.values ?? {} : {};
  const e = state.status === "error" ? state.fieldErrors ?? {} : {};

  if (state.status === "success") {
    return (
      <SuccessCard title="Message sent" body="Thank you for getting in touch. DNA will reply to you as soon as possible." reference={state.reference} onReset={onReset} />
    );
  }

  return (
    <form action={action} className="relative space-y-4" noValidate>
      <Honeypot />
      <TextField name="name" label="Full name" autoComplete="name" defaultValue={v.name} error={e.name} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="phone" label="Mobile / WhatsApp" type="tel" inputMode="tel" autoComplete="tel" defaultValue={v.phone} error={e.phone} />
        <TextField name="email" label="Email" type="email" autoComplete="email" optional defaultValue={v.email} error={e.email} />
      </div>
      <TextArea name="message" label="Your question" rows={5} defaultValue={v.message} error={e.message} />
      <FormAlert state={state} />
      <SubmitButton>Send your question</SubmitButton>
    </form>
  );
}
