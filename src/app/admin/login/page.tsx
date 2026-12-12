import Link from "next/link";
import { ArrowLeft, CalendarHeart, Download, MessageCircle, ShieldCheck } from "lucide-react";
import { LoginForm } from "./login-form";
import { Logo } from "@/components/logo";
import { Portrait } from "@/components/portrait";
import { LinePattern, Petals, Sprig } from "@/components/decor";

const can = [
  { icon: CalendarHeart, text: "See every consultation, purchase and question sent from the website" },
  { icon: MessageCircle, text: "Reply by WhatsApp or phone in one tap, then mark it contacted or confirmed" },
  { icon: Download, text: "Keep private notes and export everything as a spreadsheet" },
];

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh bg-white lg:grid-cols-2">
      {/* About this area */}
      <section className="relative hidden overflow-hidden bg-plum-100 px-12 py-14 lg:flex lg:flex-col xl:px-16">
        <LinePattern className="absolute inset-0 h-full w-full text-plum-300/50" />
        <Sprig className="absolute -right-6 top-8 w-44 text-plum-900/25" />
        <Petals className="absolute bottom-10 right-12 w-20 text-sage-600" />
        <div className="relative">
          <Logo />
        </div>
        <div className="relative mt-auto max-w-md">
          <div className="relative mb-10 w-40">
            <div aria-hidden className="absolute -inset-3 rounded-[58%_42%_46%_54%/48%_56%_44%_52%] bg-white/70" />
            <Portrait shape="blob" className="relative aspect-square w-full" />
          </div>
          <span className="inline-block border-b border-sage-700/60 pb-1.5 text-[13px] font-bold uppercase tracking-[0.16em] text-sage-700">Enquiries dashboard</span>
          <h2 className="mt-5 font-display text-5xl leading-[1.12] text-plum-900">Every enquiry, in one calm place</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            This private area is for Dr. Neha and her team. Patients don&apos;t need an account; their requests from the website arrive here.
          </p>
          <ul className="mt-8 space-y-4">
            {can.map(({ icon: Icon, text }) => (
              <li key={text} className="flex gap-4 text-plum-900">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-sage-700 shadow-soft"><Icon className="size-[18px]" /></span>
                <span className="pt-2 leading-snug">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sign in */}
      <section className="relative flex flex-col px-6 py-10 sm:px-12">
        <div className="flex items-center justify-between">
          <span className="lg:hidden"><Logo /></span>
          <Link href="/" className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-sage-700 hover:text-sage-800">
            <ArrowLeft className="size-4" /> Back to website
          </Link>
        </div>

        <div className="mx-auto my-auto w-full max-w-sm py-16">
          <span className="inline-block border-b border-sage-700/60 pb-1.5 text-[13px] font-bold uppercase tracking-[0.16em] text-sage-700">Admin</span>
          <h1 className="mt-5 font-display text-5xl leading-[1.12] text-plum-900">Sign in</h1>
          <p className="mt-3 text-ink-soft lg:hidden">
            The private dashboard for Dr. Neha and her team to manage consultation, purchase and general enquiries.
          </p>
          <p className="mt-3 hidden text-ink-soft lg:block">Enter the admin password to see and manage enquiries.</p>
          <LoginForm />
          <p className="mt-8 flex gap-2.5 text-sm leading-relaxed text-ink-soft">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-sage-700" />
            <span>
              Patient details stay private. Forgot the password? Ask whoever set up the website; it&apos;s the <code className="rounded bg-plum-100 px-1 text-[13px] text-plum-900">ADMIN_PASSWORD</code> setting on Vercel.
            </span>
          </p>
        </div>
      </section>
    </main>
  );
}
