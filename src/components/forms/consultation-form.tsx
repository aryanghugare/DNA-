"use client";

import { useActionState, useState } from "react";
import { submitConsultationEnquiry } from "@/app/actions/enquiry";
import type { FormState } from "@/lib/validation";
import { ChoiceGroup, FormAlert, Honeypot, SubmitButton, SuccessCard, TextArea, TextField } from "./fields";

const initial: FormState = { status: "idle" };

export function ConsultationForm() {
  const [key, setKey] = useState(0);
  return <Inner key={key} onReset={() => setKey((k) => k + 1)} />;
}

function Inner({ onReset }: { onReset: () => void }) {
  const [state, action] = useActionState(submitConsultationEnquiry, initial);
  const v = state.status === "error" ? state.values ?? {} : {};
  const e = state.status === "error" ? state.fieldErrors ?? {} : {};

  if (state.status === "success") {
    return (
      <SuccessCard
        title="Appointment request received"
        body="Thank you. The clinic will contact you to confirm availability and explain the consultation process, including the video-call platform and fees."
        reference={state.reference}
        onReset={onReset}
      />
    );
  }

  return (
    <form action={action} className="relative space-y-4" noValidate>
      <Honeypot />
      <ChoiceGroup
        name="visit"
        label="Appointment type"
        defaultValue={v.visit ?? "first"}
        error={e.visit}
        options={[
          { value: "first", label: "First consultation", hint: "Approx. 60–90 min" },
          { value: "follow-up", label: "Follow-up", hint: "Existing patient" },
        ]}
      />
      <TextField name="name" label="Full name" autoComplete="name" defaultValue={v.name} error={e.name} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="phone" label="Mobile / WhatsApp" type="tel" inputMode="tel" autoComplete="tel" defaultValue={v.phone} error={e.phone} />
        <TextField name="email" label="Email" type="email" autoComplete="email" optional defaultValue={v.email} error={e.email} />
      </div>
      <ChoiceGroup
        name="preferredTime"
        label="Preferred time of day"
        columns={4}
        defaultValue={v.preferredTime ?? "flexible"}
        error={e.preferredTime}
        options={[
          { value: "morning", label: "Morning" },
          { value: "afternoon", label: "Afternoon" },
          { value: "evening", label: "Evening" },
          { value: "flexible", label: "Flexible" },
        ]}
      />
      <TextArea name="message" label="Briefly, what would you like help with?" optional rows={3} defaultValue={v.message} error={e.message} />
      <FormAlert state={state} />
      <SubmitButton>Send consultation request</SubmitButton>
      <p className="text-center text-xs leading-relaxed text-ink-soft">
        Not for emergencies. For severe or urgent symptoms, contact local emergency services.
      </p>
    </form>
  );
}
