"use client";

import clsx from "clsx";
import { useFormStatus } from "react-dom";
import { motion } from "motion/react";
import { AlertCircle, ArrowRight, Check, Loader2 } from "lucide-react";
import type { FormState } from "@/lib/validation";

const control =
  "peer w-full rounded-2xl border-0 bg-white px-4 pb-2.5 pt-6 text-[15px] text-ink ring-1 ring-plum-200 transition-shadow placeholder:text-transparent focus:outline-none focus:ring-2 focus:ring-sage-700 aria-[invalid=true]:ring-red-400";

function Label({ htmlFor, children, optional }: { htmlFor: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="pointer-events-none absolute left-4 top-2 text-[13px] font-semibold text-plum-900">
      {children}
      {optional && <span className="ml-1 font-normal text-ink-soft">(optional)</span>}
    </label>
  );
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 pl-1 text-sm font-medium text-red-700">
      <AlertCircle className="size-3.5" /> {error}
    </p>
  );
}

type Common = {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  defaultValue?: string;
  className?: string;
};

export function TextField({
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
  ...p
}: Common & {
  type?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  placeholder?: string;
}) {
  const id = `f-${p.name}`;
  return (
    <div className={clsx("relative", p.className)}>
      <input
        id={id}
        name={p.name}
        type={type}
        defaultValue={p.defaultValue}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder ?? p.label}
        required={!p.optional}
        aria-invalid={!!p.error}
        aria-describedby={p.error ? `${id}-error` : undefined}
        className={control}
      />
      <Label htmlFor={id} optional={p.optional}>{p.label}</Label>
      <ErrorText id={id} error={p.error} />
    </div>
  );
}

export function TextArea({ rows = 4, ...p }: Common & { rows?: number }) {
  const id = `f-${p.name}`;
  return (
    <div className={clsx("relative", p.className)}>
      <textarea
        id={id}
        name={p.name}
        rows={rows}
        defaultValue={p.defaultValue}
        placeholder={p.label}
        required={!p.optional}
        maxLength={1500}
        aria-invalid={!!p.error}
        aria-describedby={p.error ? `${id}-error` : undefined}
        className={clsx(control, "resize-none pt-7")}
      />
      <Label htmlFor={id} optional={p.optional}>{p.label}</Label>
      <ErrorText id={id} error={p.error} />
    </div>
  );
}

export function ChoiceGroup({
  name,
  label,
  options,
  defaultValue,
  error,
  columns = 2,
}: {
  name: string;
  label: string;
  options: { value: string; label: string; hint?: string }[];
  defaultValue?: string;
  error?: string;
  columns?: 2 | 3 | 4;
}) {
  return (
    <fieldset>
      <legend className="mb-2.5 pl-1 text-[15px] font-semibold text-plum-900">{label}</legend>
      <div className={clsx("grid gap-2", columns === 2 && "grid-cols-2", columns === 3 && "grid-cols-3", columns === 4 && "grid-cols-2 sm:grid-cols-4")}>
        {options.map((o) => (
          <label key={o.value} className="group relative cursor-pointer">
            <input type="radio" name={name} value={o.value} defaultChecked={defaultValue === o.value} className="peer sr-only" required />
            <span className="flex h-full flex-col rounded-2xl bg-white px-4 py-3 ring-1 ring-plum-200 transition-all peer-checked:bg-sage-700 peer-checked:ring-sage-700 peer-focus-visible:ring-2 peer-focus-visible:ring-sage-700 group-hover:ring-sage-400">
              <span className="text-sm font-semibold text-plum-900 group-has-checked:text-white">{o.label}</span>
              {o.hint && <span className="mt-0.5 text-xs text-ink-soft group-has-checked:text-white/85">{o.hint}</span>}
            </span>
            <Check className="absolute right-3 top-3 size-4 text-white opacity-0 transition-opacity peer-checked:opacity-100" />
          </label>
        ))}
      </div>
      {error && <p className="mt-1.5 pl-1 text-sm font-medium text-red-700">{error}</p>}
    </fieldset>
  );
}

/** Hidden field that bots tend to fill and humans never see. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Company <input type="text" name="company" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="group relative flex h-13 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-sage-700 px-7 text-base font-semibold text-white shadow-[0_10px_24px_-10px_rgba(199,90,52,.6)] transition-colors duration-500 hover:bg-sage-800 active:translate-y-px disabled:opacity-70"
    >
      {pending ? <Loader2 className="size-5 animate-spin" /> : children}
      {!pending && <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />}
    </button>
  );
}

export function FormAlert({ state }: { state: FormState }) {
  if (state.status !== "error") return null;
  return (
    <div role="alert" className="flex items-start gap-3 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
      <AlertCircle className="mt-0.5 size-4 shrink-0" /> {state.message}
    </div>
  );
}

export function SuccessCard({ title, body, reference, onReset }: { title: string; body: string; reference: string; onReset?: () => void }) {
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center px-2 py-10 text-center"
    >
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
        className="grid size-20 place-items-center rounded-full bg-sage-100 ring-8 ring-sage-50"
      >
        <Check className="size-9 text-sage-700" strokeWidth={2.5} />
      </motion.span>
      <h3 className="mt-7 font-display text-3xl text-plum-900">{title}</h3>
      <p className="mt-3 max-w-md leading-relaxed text-ink-soft">{body}</p>
      {reference !== "DNA-THANKYOU" && (
        <p className="mt-6 rounded-full bg-plum-100 px-4 py-2 text-sm text-plum-800">
          Your reference: <span className="font-mono font-bold">{reference}</span>
        </p>
      )}
      {onReset && (
        <button type="button" onClick={onReset} className="mt-6 text-sm font-semibold text-plum-700 underline-offset-4 hover:underline">
          Send another enquiry
        </button>
      )}
    </motion.div>
  );
}
