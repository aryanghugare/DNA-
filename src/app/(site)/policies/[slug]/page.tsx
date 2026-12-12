import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import clsx from "clsx";
import { FileText } from "lucide-react";
import { policies } from "@/lib/site";
import { policyContent } from "@/lib/policies";
import { Eyebrow } from "@/components/ui";

export function generateStaticParams() {
  return policies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/policies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = policyContent[slug];
  return p ? { title: p.title, description: p.intro } : {};
}

export default function PolicyPage({ params }: PageProps<"/policies/[slug]">) {
  // Read the slug inside Suspense so the route's shell can be shared across policy links.
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <PolicyDetail params={params} />
    </Suspense>
  );
}

async function PolicyDetail({ params }: { params: PageProps<"/policies/[slug]">["params"] }) {
  const { slug } = await params;
  const policy = policyContent[slug];
  if (!policy) notFound();

  return (
    <section className="container-page grid gap-12 pt-32 sm:pt-40 lg:grid-cols-12">
      <aside className="lg:col-span-3">
        <nav aria-label="Policies" className="space-y-1 lg:sticky lg:top-28">
          {policies.map((p) => (
            <Link
              key={p.slug}
              href={`/policies/${p.slug}`}
              className={clsx("flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors", p.slug === slug ? "bg-sage-700 text-white" : "text-plum-900 hover:bg-plum-100")}
            >
              <FileText className="size-4" /> {p.label}
            </Link>
          ))}
        </nav>
      </aside>
      <article className="lg:col-span-8 lg:col-start-5">
        <Eyebrow>Policies</Eyebrow>
        <h1 className="mt-6 font-display text-5xl text-plum-900 sm:text-6xl">{policy.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-soft">{policy.intro}</p>
        <p className="mt-6 rounded-2xl bg-plum-100 px-5 py-3 text-[15px] text-plum-900">
          This policy is being finalised and will be updated before launch.
        </p>
        <div className="mt-12 space-y-10">
          {policy.sections.map((s) => (
            <div key={s.heading} className="border-t border-plum-200 pt-8">
              <h2 className="font-display text-3xl text-plum-900">{s.heading}</h2>
              {s.body.map((para, i) => (
                <p key={i} className="mt-4 leading-relaxed text-ink-soft">{para}</p>
              ))}
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
