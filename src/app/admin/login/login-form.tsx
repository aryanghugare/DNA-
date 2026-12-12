"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { login } from "@/app/actions/admin";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className="group flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-sage-700 text-base font-semibold text-white shadow-[0_10px_24px_-10px_rgba(199,90,52,.6)] transition-colors duration-500 hover:bg-sage-800 disabled:opacity-70"
    >
      {pending ? <Loader2 className="size-5 animate-spin" /> : <>Sign in <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></>}
    </button>
  );
}

export function LoginForm() {
  const [state, action] = useActionState(login, {});
  const [show, setShow] = useState(false);
  return (
    <form action={action} className="mt-9 space-y-4">
      <div className="relative">
        <input
          id="admin-password"
          type={show ? "text" : "password"}
          name="password"
          required
          autoFocus
          autoComplete="current-password"
          placeholder="Password"
          aria-invalid={!!state.error}
          aria-describedby={state.error ? "login-error" : undefined}
          className="peer w-full rounded-2xl border-0 bg-white px-4 pb-2.5 pr-12 pt-6 text-[15px] text-ink ring-1 ring-plum-200 transition-shadow placeholder:text-transparent focus:outline-none focus:ring-2 focus:ring-sage-700 aria-[invalid=true]:ring-red-400"
        />
        <label htmlFor="admin-password" className="pointer-events-none absolute left-4 top-2 text-[13px] font-semibold text-plum-900">Password</label>
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-plum-500 hover:bg-plum-100 hover:text-plum-900"
        >
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      {state.error && (
        <p id="login-error" role="alert" className="flex items-center gap-2 text-sm font-medium text-red-700">
          <AlertCircle className="size-4 shrink-0" /> {state.error}
        </p>
      )}
      <Submit />
    </form>
  );
}
