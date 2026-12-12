import Link from "next/link";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import { LinePattern } from "./decor";

type Variant = "primary" | "secondary" | "ghost" | "light";

const variants: Record<Variant, string> = {
  primary:
    "bg-sage-700 text-white shadow-[0_10px_24px_-10px_rgba(199,90,52,.6)] hover:bg-sage-800",
  secondary: "bg-white text-plum-900 ring-1 ring-plum-900/15 hover:ring-sage-700 hover:text-sage-800",
  ghost: "text-plum-800 hover:bg-plum-100",
  light: "bg-white text-plum-800 hover:bg-plum-100",
};

export function buttonClass(variant: Variant = "primary", size: "md" | "lg" = "md") {
  return clsx(
    "group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-colors duration-500 active:translate-y-px disabled:opacity-60 disabled:pointer-events-none",
    size === "lg" ? "h-14 px-8 text-base" : "h-11 px-6 text-[15px]",
    variants[variant],
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = true,
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} data-primary-cta={variant === "primary" ? "" : undefined} className={clsx(buttonClass(variant, size), className)}>
      <span className="roll">
        <span>{children}</span>
        <span aria-hidden>{children}</span>
      </span>
      {arrow && (
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      )}
    </Link>
  );
}

/** Quiet secondary action: underlined text with an arrow that moves on hover. */
export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={clsx(
        "group inline-flex items-center gap-1.5 font-semibold text-sage-700 underline decoration-sage-200 decoration-2 underline-offset-[7px] transition-colors hover:decoration-sage-700",
        className,
      )}
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; tone?: "sage" | "plum" | "light"; className?: string }) {
  return (
    <span className={clsx("inline-block border-b border-sage-700/60 pb-1.5 text-[13px] font-bold uppercase tracking-[0.16em] text-sage-700", className)}>
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={clsx("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-5 font-display text-4xl leading-[1.15] text-plum-900 text-balance sm:text-[3.25rem]">{title}</h2>
      {body && <p className="mt-5 text-lg leading-relaxed text-ink-soft">{body}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, body, children }: { eyebrow: string; title: React.ReactNode; body?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden pt-36 pb-14 sm:pt-44 sm:pb-20">
      <LinePattern className="absolute inset-0 -z-10 h-full w-full text-plum-300/40" />
      <div className="container-page">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.1] text-plum-900 text-balance sm:text-7xl">{title}</h1>
        {body && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{body}</p>}
        {children}
      </div>
    </section>
  );
}
