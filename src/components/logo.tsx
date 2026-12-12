import Link from "next/link";
import clsx from "clsx";

/** Small monogram, used only in the admin area. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={clsx("grid place-items-center rounded-full border-2 border-current text-sm font-bold", className)}>
      DN
    </span>
  );
}

/** Wordmark: the practice name, set in type. No icon. */
export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" className={clsx("leading-none", className)} aria-label="Dr. Neha Answers, home">
      <span className={clsx("block whitespace-nowrap font-display text-[26px] sm:text-[30px]", light ? "text-white" : "text-plum-900")}>
        Dr. Neha <span className={light ? "text-sage-400" : "text-sage-700"}>Answers</span>
      </span>
    </Link>
  );
}
