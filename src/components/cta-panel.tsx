import { ButtonLink, TextLink } from "./ui";
import { Petals, Sprig } from "./decor";
import { Reveal } from "./reveal";

export function CtaPanel() {
  return (
    <section className="container-page pt-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-[20px] bg-plum-100 px-6 py-16 text-center sm:px-12 sm:py-24">
          <Sprig className="absolute -bottom-6 -left-6 w-44 text-plum-900/20 sm:w-56" />
          <Sprig flip className="absolute -right-6 -top-8 w-40 text-plum-900/20 sm:w-52" />
          <Petals className="absolute right-10 top-8 w-16 text-sage-600" />
          <div className="relative mx-auto max-w-2xl">
            <p className="inline-block border-b border-sage-700/60 pb-1.5 text-[13px] font-bold uppercase tracking-[0.16em] text-sage-700">Get in touch</p>
            <h2 className="mt-5 font-display text-4xl leading-[1.15] text-plum-900 text-balance sm:text-6xl">
              Have a question? We&apos;re here to help.
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
              Request a consultation, enquire about Avelyn, or simply ask. We&apos;ll get back to you personally.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
              <ButtonLink href="/contact?type=consultation" size="lg">Book a consultation</ButtonLink>
              <TextLink href="/contact?type=general">Ask a question</TextLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
