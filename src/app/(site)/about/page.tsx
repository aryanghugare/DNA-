import type { Metadata } from "next";
import { Check } from "lucide-react";
import { approach, site } from "@/lib/site";
import { ButtonLink, Eyebrow, TextLink } from "@/components/ui";
import { Portrait } from "@/components/portrait";
import { Reveal } from "@/components/reveal";
import { CtaPanel } from "@/components/cta-panel";
import { Sprig } from "@/components/decor";

export const metadata: Metadata = {
  title: "About Dr. Neha",
  description: "Dr. Neha Ghugare is a homoeopathic physician with BHMS and MD (Homoeopathy), and a Bach flower therapist offering online consultations through DNA, Dr. Neha Answers.",
};

export default function AboutPage() {
  const { doctor } = site;
  return (
    <>
      {/* Profile: photo and introduction together, like meeting her */}
      <section className="pt-32 sm:pt-40">
        <div className="container-page grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="relative lg:sticky lg:top-28 lg:col-span-5">
            <div aria-hidden className="absolute -inset-5 -z-10 rounded-[58%_42%_46%_54%/48%_56%_44%_52%] bg-plum-100 motion-safe:animate-[blob_14s_ease-in-out_infinite]" />
            <Sprig className="absolute -right-8 -top-10 z-10 w-36 text-plum-900/60" />
            <Portrait className="mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none" />
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>About</Eyebrow>
              <h1 className="mt-5 font-display text-5xl leading-[1.15] text-plum-900 sm:text-6xl">{doctor.name}</h1>
              <p className="mt-3 text-xl text-sage-700">{doctor.roles}</p>
              <div className="mt-8 space-y-4 text-lg leading-relaxed text-ink-soft">
                <p>
                  Dr. Neha Ghugare is a homoeopathic physician with BHMS and MD (Homoeopathy). She is also a Bach flower therapist who incorporates an understanding of emotional well-being into her approach to patient care. Her clinical interests are detailed case-taking, individualised homoeopathic consultation and patient education.
                </p>
                <p>
                  She founded <strong className="font-semibold text-plum-900">DNA, Dr. Neha Answers</strong>, as a clear, approachable place to learn about her services, request a consultation and enquire about selected wellness products. Consultations are online, by prior appointment.
                </p>
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <ButtonLink href="/contact?type=consultation" size="lg">Book a consultation</ButtonLink>
                <TextLink href="/services">How consultations work</TextLink>
              </div>
            </Reveal>

            {/* Credentials as a simple record, not badges */}
            <Reveal delay={0.08} className="mt-16 scroll-mt-28">
              <h2 id="qualifications" className="scroll-mt-28 text-xs font-semibold uppercase tracking-[0.14em] text-sage-700">Qualifications</h2>
              <dl className="mt-4 divide-y divide-plum-900/10 border-y border-plum-900/10">
                {doctor.qualifications.map((q) => (
                  <div key={q.label} className="grid gap-1 py-5 sm:grid-cols-3 sm:gap-6">
                    <dt className="font-semibold text-plum-900">{q.label}</dt>
                    <dd className="text-ink-soft sm:col-span-2">
                      {q.detail}
                      {q.status && <span className="block text-sm text-sage-700">{q.status}</span>}
                    </dd>
                  </div>
                ))}
                <div className="grid gap-1 py-5 sm:grid-cols-3 sm:gap-6">
                  <dt className="font-semibold text-plum-900">Registration</dt>
                  <dd className="text-ink-soft sm:col-span-2">{doctor.registration ?? "Details to be published"}</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.1} className="mt-12">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-700">Clinical interests</h2>
              <ul className="mt-4 space-y-3">
                {doctor.interests.map((i) => (
                  <li key={i} className="flex gap-3 text-lg text-plum-900">
                    <Check className="mt-1.5 size-4 shrink-0 text-plum-700" /> {i}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Approach: numbered editorial rows */}
      <section id="approach" className="mt-24 scroll-mt-20 bg-white py-24 sm:mt-32 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Her approach</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-[1.15] text-plum-900 sm:text-5xl">What you can expect from every consultation</h2>
          </Reveal>
          <ol className="lg:col-span-7 lg:col-start-6">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.06} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-plum-900/10 py-7 first:pt-0 sm:grid-cols-[4rem_1fr]">
                <span className="font-display text-3xl text-plum-300">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-semibold text-plum-900">{a.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-soft">{a.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <div className="pt-24">
        <CtaPanel />
      </div>
    </>
  );
}
