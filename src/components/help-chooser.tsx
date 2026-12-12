import Link from "next/link";
import { ArrowRight, CalendarHeart, Leaf, MessageCircleQuestion } from "lucide-react";
import { Eyebrow } from "./ui";
import { Reveal } from "./reveal";

/**
 * "How can I help?" — one clear path per reason for visiting, so nobody has to
 * hunt through the menu. Card style: white, soft shadow, icon tab in the corner.
 */
const paths = [
  {
    href: "/contact?type=consultation",
    icon: CalendarHeart,
    question: "I'd like a consultation",
    answer: "Request a time online. The clinic confirms by phone or WhatsApp.",
    cta: "Book a consultation",
  },
  {
    href: "/contact?type=general",
    icon: MessageCircleQuestion,
    question: "I have a question first",
    answer: "Ask anything about consultations or homoeopathy before you decide.",
    cta: "Ask a question",
  },
  {
    href: "/products",
    icon: Leaf,
    question: "I'm looking for Avelyn",
    answer: "Hair and scalp care with every ingredient listed openly.",
    cta: "View products",
  },
];

export function HelpChooser({ closing = false }: { closing?: boolean }) {
  return (
    <section aria-labelledby="help-title" className={closing ? "-mb-24 bg-plum-50 pb-48 pt-24 sm:pb-52 sm:pt-28" : "bg-plum-50 py-24 sm:py-28"}>
      <div className="container-page">
        <Reveal className="text-center">
          <Eyebrow>{closing ? "Your next step" : "Where would you like to start?"}</Eyebrow>
          <h2 id="help-title" className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-[1.15] text-plum-900 sm:text-[3.25rem]">
            How can I help you today?
          </h2>
          {closing && <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">Choose what fits you best. Every message is answered personally.</p>}
        </Reveal>
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {paths.map(({ href, icon: Icon, question, answer, cta }, i) => (
            <Reveal as="li" key={href} delay={i * 0.08}>
              <Link
                href={href}
                className="group relative flex h-full flex-col rounded-[20px] bg-white p-8 pt-10 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-20px_rgba(80,45,30,.28)]"
              >
                {/* icon tab in the top-right corner */}
                <span className="absolute right-0 top-0 grid size-16 place-items-center rounded-bl-[20px] rounded-tr-[20px] bg-white text-sage-700 shadow-[-6px_6px_18px_-10px_rgba(80,45,30,.25)] transition-colors duration-500 group-hover:bg-sage-700 group-hover:text-white">
                  <Icon className="size-6" strokeWidth={1.5} />
                </span>
                <h3 className="max-w-[80%] font-display text-[1.9rem] leading-tight text-plum-900">{question}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-ink-soft">{answer}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-plum-900 transition-colors group-hover:text-sage-700">
                  {cta} <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
