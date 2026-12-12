import { LoginForm } from "./login-form";
import { LogoMark } from "@/components/logo";
import { Helix } from "@/components/helix";

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="grain relative hidden overflow-hidden bg-plum-900 lg:block">
        <Helix rungs={22} className="absolute inset-0 justify-center opacity-70 [--w:170px]" />
        <p className="absolute bottom-10 left-10 max-w-sm font-display text-3xl leading-tight text-white">
          Every enquiry, <em>answered.</em>
        </p>
      </div>
      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <LogoMark className="size-12 text-plum-700" />
          <h1 className="mt-8 font-display text-4xl text-plum-900">DNA admin</h1>
          <p className="mt-2 text-ink-soft">Sign in to manage consultation and purchase enquiries.</p>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
