import Image from "next/image";
import clsx from "clsx";
import { site } from "@/lib/site";

/** Doctor portrait. Renders the real photo once `site.doctor.portrait` is set; otherwise an illustrated placeholder. */
export function Portrait({ className, shape = "card" }: { className?: string; shape?: "card" | "blob" }) {
  const { portrait, name } = site.doctor;
  return (
    <div className={clsx("relative overflow-hidden bg-plum-700", shape === "blob" ? "rounded-[46%_54%_50%_50%/52%_46%_54%_48%]" : "rounded-[20px]", className)}>
      {portrait ? (
        <Image src={portrait} alt={`Portrait of ${name}`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_30%]" priority />
      ) : (
        <>
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_15%,#5e8c85,transparent_70%),radial-gradient(70%_50%_at_80%_100%,#6f8878,transparent_70%)]" />
          {/* abstract figure */}
          <svg viewBox="0 0 400 500" className="absolute inset-x-0 bottom-0 w-full" aria-hidden>
            <circle cx="200" cy="190" r="78" fill="#e9f0ed" opacity=".14" />
            <path d="M60 500c0-110 62-180 140-180s140 70 140 180Z" fill="#e9f0ed" opacity=".14" />
            <path d="M150 340c20 40 80 40 100 0" stroke="#e4d7c8" strokeWidth="3" fill="none" opacity=".7" />
            <circle cx="200" cy="392" r="9" fill="none" stroke="#e4d7c8" strokeWidth="3" opacity=".7" />
          </svg>
          <span className="absolute left-6 top-6 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-plum-100 ring-1 ring-white/15 backdrop-blur">
            Portrait coming soon
          </span>
        </>
      )}
    </div>
  );
}
