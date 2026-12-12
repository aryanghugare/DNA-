"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, Loader2, LockKeyhole } from "lucide-react";
import { login } from "@/app/actions/admin";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-plum-700 font-bold text-white transition-colors hover:bg-plum-800 disabled:opacity-70">
      {pending ? <Loader2 className="size-5 animate-spin" /> : "Sign in"}
    </button>
  );
}

export function LoginForm() {
  const [state, action] = useActionState(login, {});
  return (
    <form action={action} className="mt-10 space-y-4">
      <label className="block">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-plum-500">Password</span>
        <div className="relative mt-2">
          <LockKeyhole className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-plum-400" />
          <input
            type="password"
            name="password"
            required
            autoFocus
            autoComplete="current-password"
            className="h-12 w-full rounded-2xl bg-white pl-11 pr-4 ring-1 ring-plum-200 focus:outline-none focus:ring-2 focus:ring-plum-600"
          />
        </div>
      </label>
      {state.error && (
        <p role="alert" className="flex items-center gap-2 text-sm font-medium text-red-600">
          <AlertCircle className="size-4 shrink-0" /> {state.error}
        </p>
      )}
      <Submit />
    </form>
  );
}
