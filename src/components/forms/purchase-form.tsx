"use client";

import { useActionState, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { submitPurchaseEnquiry } from "@/app/actions/enquiry";
import { products } from "@/lib/site";
import type { FormState } from "@/lib/validation";
import { ChoiceGroup, FormAlert, Honeypot, SubmitButton, SuccessCard, TextArea, TextField } from "./fields";

const initial: FormState = { status: "idle" };

export function PurchaseForm({ defaultProduct }: { defaultProduct?: string }) {
  const [key, setKey] = useState(0);
  return <PurchaseFormInner key={key} defaultProduct={defaultProduct} onReset={() => setKey((k) => k + 1)} />;
}

function PurchaseFormInner({ defaultProduct, onReset }: { defaultProduct?: string; onReset: () => void }) {
  const [state, action] = useActionState(submitPurchaseEnquiry, initial);
  const v = state.status === "error" ? state.values ?? {} : {};
  const e = state.status === "error" ? state.fieldErrors ?? {} : {};
  const [qty, setQty] = useState(Number(v.quantity) || 1);

  if (state.status === "success") {
    return (
      <SuccessCard
        title="Thank you for your enquiry"
        body="DNA will contact you to confirm product availability, total price, delivery details and payment instructions. Your order will be considered confirmed only after these details are agreed."
        reference={state.reference}
        onReset={onReset}
      />
    );
  }

  return (
    <form action={action} className="relative space-y-4" noValidate>
      <Honeypot />
      <ChoiceGroup
        name="product"
        label="Product"
        defaultValue={v.product ?? defaultProduct ?? products[0].slug}
        error={e.product}
        options={products.map((p) => ({ value: p.slug, label: p.name, hint: p.size }))}
      />

      <div className="flex items-center justify-between gap-4">
        <span className="pl-1 text-[15px] font-semibold text-plum-900">How many?</span>
        <div className="flex h-[58px] items-center justify-between gap-1 rounded-2xl bg-white px-2 ring-1 ring-plum-200 w-40">
          <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-10 place-items-center rounded-xl text-plum-700 hover:bg-plum-100">
            <Minus className="size-4" />
          </button>
          <div className="text-center">
                        <input name="quantity" value={qty} readOnly aria-label="Quantity" className="w-8 bg-transparent text-center text-base font-bold text-plum-900 focus:outline-none" />
          </div>
          <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(20, q + 1))} className="grid size-10 place-items-center rounded-xl text-plum-700 hover:bg-plum-100">
            <Plus className="size-4" />
          </button>
        </div>
      </div>
      {e.quantity && <p className="-mt-2 pl-1 text-sm font-medium text-red-700">{e.quantity}</p>}

      <TextField name="name" label="Full name" autoComplete="name" defaultValue={v.name} error={e.name} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="phone" label="Mobile / WhatsApp" type="tel" inputMode="tel" autoComplete="tel" defaultValue={v.phone} error={e.phone} />
        <TextField name="email" label="Email" type="email" autoComplete="email" optional defaultValue={v.email} error={e.email} />
      </div>
      <TextField name="location" label="Delivery city / PIN code" autoComplete="postal-code" defaultValue={v.location} error={e.location} />
      <TextArea name="message" label="Message" optional rows={3} defaultValue={v.message} error={e.message} />

      <FormAlert state={state} />
      <SubmitButton>Submit Purchase Enquiry</SubmitButton>
      <p className="text-center text-xs leading-relaxed text-ink-soft">
        No payment is taken now. We&apos;ll confirm price, delivery and payment options with you first.
      </p>
    </form>
  );
}
