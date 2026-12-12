import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { consultationSteps, emergencyNote } from "@/lib/site";
import { stepDetails } from "@/lib/step-details";
import { ButtonLink, Eyebrow, PageHero, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { ConsultationForm } from "@/components/forms/consultation-form";

export const metadata: Metadata = {
  title: "Online consultations",
  description: "Online homoeopathic consultations by prior appointment, with a detailed 60–90 minute first consultation, plus health education.",
};

const glance = [
  { label: "Where", value: "Online, over a video-call platform agreed with you" },
  { label: "Booking", value: "By prior appointment only" },
  { label: "First consultation", value: "About 60–90 minutes, for a detailed case history" },
  { label: "Follow-ups", value: "Arranged according to your needs" },
  { label: "Fees", value: "Explained when the clinic confirms your appointment" },
  { label: "Also included", value: "Clear explanations of the process and your options" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Online homoeopathic consultations"
        body="Consultations are offered online by prior appointment, with time set aside to understand you properly."
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <ButtonLink href="#book" size="lg">Book a consultation</ButtonLink>
          <a href="#steps" className="text-sm font-semibold text-plum-800 underline decoration-plum-300 underline-offset-[6px] hover:decoration-plum-800">See how it works</a>
        </div>
      </PageHero>

      {/* At a glance: a quiet summary table instead of feature cards */}
      <section className="container-page">
        <Reveal className="overflow-hidden rounded-3xl bg-white ring-1 ring-plum-900/10">
          <h2 className="border-b border-plum-900/10 px-6 py-4 text-sm font-semibold text-ink-soft sm:px-8">At a glance</h2>
          <dl className="grid gap-px bg-plum-900/10 sm:grid-cols-2">
            {glance.map((g) => (
              <div key={g.label} className="bg-white px-6 py-5 sm:px-8">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-700">{g.label}</dt>
                <dd className="mt-1.5 text-plum-900">{g.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Steps: vertical timeline with the detail written out */}
      <section id="steps" className="container-page scroll-mt-28 py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading eyebrow="How it works" title="From first message to your plan" />
          </Reveal>
          <ol className="relative lg:col-span-7 lg:col-start-6">
            <span aria-hidden className="absolute bottom-6 left-[17px] top-2 w-px bg-plum-900/15" />
            {consultationSteps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.06} className="relative grid grid-cols-[2.25rem_1fr] gap-5 pb-10 last:pb-0">
                <span className="relative grid size-9 place-items-center rounded-full bg-cream text-sm font-semibold text-plum-800 ring-1 ring-plum-900/20">{i + 1}</span>
                <div className="pt-1">
                  <h3 className="text-xl font-semibold text-plum-900">{s.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-soft">{s.body}</p>
                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-sage-800">
                    {stepDetails[i].points.map((p) => <li key={p}>· {p}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal className="mt-16 flex gap-4 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-200/80 sm:p-6">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600" />
          <p className="leading-relaxed text-amber-900"><strong className="font-semibold">Not for emergencies.</strong> {emergencyNote}</p>
        </Reveal>
      </section>

      <section id="book" className="scroll-mt-28 bg-plum-100 py-24 sm:py-32">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Book</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-[1.15] text-plum-900 sm:text-5xl">Book a consultation</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Share a few details. The clinic will contact you to confirm availability, explain the process and let you know the fees.
            </p>
            <p className="mt-6 text-sm text-ink-soft">No payment is needed to send a request.</p>
          </Reveal>
          <Reveal delay={0.08} className="rounded-3xl bg-white p-6 ring-1 ring-plum-900/10 sm:p-10 lg:col-span-7">
            <ConsultationForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
