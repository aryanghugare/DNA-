import Link from "next/link";
import { ArrowRight, BadgeCheck, Check, Info, Video } from "lucide-react";
import { LinePattern, Petals, Sprig, Swash } from "@/components/decor";
import { emergencyNote, faqs, products, site } from "@/lib/site";
import { ButtonLink, Eyebrow, SectionHeading, TextLink } from "@/components/ui";
import { HelpChooser } from "@/components/help-chooser";
import { StepsExplorer } from "@/components/steps-explorer";
import { Bottle } from "@/components/bottle";
import { Portrait } from "@/components/portrait";
import { Reveal } from "@/components/reveal";
import { Faq } from "@/components/faq";
import { CtaPanel } from "@/components/cta-panel";
import { Reviews } from "@/components/reviews";

/*
 * Doctor-first structure: each section answers one question a patient has, in order.
 * 1. Who is she?  2. The essentials at a glance  3. Her background and approach
 * 4. What happens when I book?  5. Products  6. Questions  7. Get in touch
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <HelpChooser />
      <AboutDoctor />
      <HowItWorks />
      <Reviews />
      <ProductsShowcase />
      <section className="container-page py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow="Good to know" title="Common questions" body="The essentials about consultations and purchase enquiries. Can't find what you need? Just ask." />
            <TextLink href="/contact?type=general" className="mt-8">Ask a question</TextLink>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>
      <CtaPanel />
    </>
  );
}

/* 1. Who is she? */
function Hero() {
  const { doctor } = site;
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-44">
      <LinePattern className="absolute inset-0 -z-10 h-full w-full text-plum-300/40" />
      <Petals className="absolute -left-4 bottom-10 -z-10 hidden w-28 text-sage-400 lg:block" />
      <div className="container-page grid items-center gap-10 pb-24 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal>
            <Eyebrow>{doctor.title}</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-7 font-display text-6xl leading-[1.15] text-plum-900 sm:text-[5.25rem]">{doctor.name}</h1>
            <p className="mt-5 font-display text-3xl text-plum-800 sm:text-4xl">
              Care that starts with{" "}
              <span className="relative inline-block">
                listening
                <Swash className="absolute -bottom-2 left-0 h-3 w-full text-sage-700 motion-safe:animate-[draw_1.2s_.6s_ease-out_both]" />
              </span>
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink-soft">
              Online homoeopathic consultations by appointment, with time to talk through your questions and concerns properly.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-5">
            <ButtonLink href="/contact?type=consultation" size="lg">Book a consultation</ButtonLink>
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-white text-sage-700 shadow-soft ring-1 ring-sage-200">
                <BadgeCheck className="size-6" strokeWidth={1.6} />
              </span>
              <span className="text-sm leading-tight text-ink-soft">
                <span className="block font-semibold text-plum-900">BHMS · MD (Hom.)</span>
                MD pursuing
              </span>
            </div>
          </Reveal>
        </div>

        <div className="relative order-first mx-auto w-full max-w-[300px] sm:max-w-md lg:order-none lg:col-span-6 lg:max-w-none">
          <Sprig className="absolute -right-6 -top-10 z-10 w-28 text-plum-900/70 sm:-top-14 sm:w-52" />
          <Petals className="absolute -right-2 -top-6 z-10 w-16 text-sage-600 sm:w-20" />
          <div aria-hidden className="absolute inset-[-6%] -z-10 rounded-[58%_42%_46%_54%/48%_56%_44%_52%] bg-plum-100 motion-safe:animate-[blob_14s_ease-in-out_infinite]" />
          <Portrait shape="blob" className="mx-auto aspect-square w-full max-w-[520px] motion-safe:animate-[portrait-in_1.1s_cubic-bezier(.22,1,.36,1)_both]" />
          <Sprig flip className="absolute -bottom-8 -left-6 w-32 text-plum-900/40" />
          <div className="absolute -bottom-4 right-0 hidden items-center gap-4 rounded-[20px] bg-white p-4 pr-6 shadow-soft motion-safe:animate-float sm:right-6 sm:flex">
            <span className="grid size-12 place-items-center rounded-2xl bg-sage-700 text-white"><Video className="size-5" /></span>
            <span>
              <span className="block font-display text-2xl leading-[1.15] text-plum-900">60–90 min</span>
              <span className="mt-1 block text-sm text-ink-soft">First online consultation</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 3. Her background and approach */
function AboutDoctor() {
  const { doctor } = site;
  return (
    <section className="container-page py-24 sm:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <Eyebrow>About Dr. Neha</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-[1.15] text-plum-900 sm:text-5xl">A clear, approachable space for homoeopathic care</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">
            Dr. Neha Ghugare is a homoeopathic physician (BHMS, MD in Homoeopathy pursuing). She founded <strong className="font-semibold text-plum-900">DNA, Dr. Neha Answers</strong>, so anyone can learn about her services, request a consultation or ask a question in one place.
          </p>
          <TextLink href="/about" className="mt-8">Read her full profile</TextLink>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
          <h3 className="text-[15px] font-semibold text-plum-900">She focuses on</h3>
          <ul className="mt-4 divide-y divide-plum-900/10 border-y border-plum-900/10">
            {doctor.interests.map((i) => (
              <li key={i} className="flex items-center gap-4 py-4 text-lg text-plum-900">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-700"><Check className="size-4" /></span>
                {i}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* 4. What happens when I book? */
function HowItWorks() {
  return (
    <section className="bg-plum-100 py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Booking a consultation" title="What happens when you book" body="Select a step to see what to expect." />
          <TextLink href="/services">Consultation details</TextLink>
        </Reveal>
        <Reveal className="mt-12">
          <StepsExplorer />
        </Reveal>
        <p className="mt-10 flex max-w-3xl gap-3 text-sm leading-relaxed text-ink-soft">
          <Info className="mt-0.5 size-4 shrink-0 text-plum-700" /> {emergencyNote}
        </p>
      </div>
    </section>
  );
}

/* 5. Products */
function ProductsShowcase() {
  return (
    <section className="container-page pt-24 sm:pt-32">
      <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading eyebrow="Products" title="Avelyn hair care" body="A hair and scalp care range developed under Dr. Neha's product concept, with every ingredient listed openly. Enquire to buy; no payment is taken online." />
        <TextLink href="/products">View products</TextLink>
      </Reveal>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {products.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <Link
              href={`/products/${p.slug}`}
              className={`group flex h-full flex-col items-start gap-6 overflow-hidden sm:flex-row sm:items-center rounded-5xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(23,40,38,.35)] sm:p-8 ${p.tone === "sage" ? "bg-sage-100" : "bg-plum-100"}`}
            >
              <div className="flex h-44 w-28 shrink-0 items-end justify-center transition-transform duration-700 group-hover:-translate-y-1.5 sm:w-36">
                {p.slug === "avelyn-hair-care-duo" ? (
                  <>
                    <Bottle className="h-36" />
                    <Bottle label="Scalp Toner" variant="toner" className="-ml-5 h-40" />
                  </>
                ) : (
                  <Bottle className="h-40" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-700">{p.size}</p>
                <h3 className="mt-1 text-2xl font-semibold text-plum-900">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.summary}</p>
                <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-plum-800">
                  View details <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
