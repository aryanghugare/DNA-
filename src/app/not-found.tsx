import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LinePattern, Sprig } from "@/components/decor";

const paths = [
  { href: "/contact?type=consultation", label: "Book a consultation" },
  { href: "/contact?type=general", label: "Ask a question" },
  { href: "/products", label: "View Avelyn products" },
];

export default function NotFound() {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-6 py-20 text-center">
      <LinePattern className="absolute inset-0 -z-10 h-full w-full text-plum-300/40" />
      <Sprig className="absolute -right-6 top-10 w-44 text-plum-900/25" />
      <Sprig flip className="absolute -left-6 bottom-10 w-44 text-plum-900/25" />
      <div className="relative max-w-md">
        <p className="font-display text-8xl text-sage-700">404</p>
        <h1 className="mt-4 font-display text-4xl text-plum-900 sm:text-5xl">This page isn&apos;t here</h1>
        <p className="mt-4 text-lg text-ink-soft">It may have moved. Here&apos;s where you can go instead:</p>
        <ul className="mt-8 divide-y divide-plum-900/10 rounded-[20px] bg-white text-left shadow-soft">
          {paths.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="group flex items-center justify-between px-6 py-4 font-semibold text-plum-900 transition-colors hover:text-sage-700">
                {p.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/" className="mt-8 inline-block font-semibold text-sage-700 underline decoration-sage-200 decoration-2 underline-offset-[7px] hover:decoration-sage-700">Back to home</Link>
      </div>
    </main>
  );
}
