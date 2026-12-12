import clsx from "clsx";

/** Illustrated dropper bottle used until final product photography is available. */
export function Bottle({
  label = "Hair Oil",
  variant = "oil",
  className,
}: {
  label?: string;
  variant?: "oil" | "toner";
  className?: string;
}) {
  const glass = variant === "oil" ? ["#8a6a3c", "#5a4424"] : ["#3d7069", "#173a37"];
  const id = `b-${variant}`;
  return (
    <svg viewBox="0 0 120 260" className={clsx("drop-shadow-[0_30px_40px_rgba(23,40,38,.28)]", className)} aria-hidden>
      <defs>
        <linearGradient id={`${id}-glass`} x1="0" x2="1">
          <stop offset="0" stopColor={glass[1]} />
          <stop offset=".35" stopColor={glass[0]} />
          <stop offset=".7" stopColor={glass[0]} />
          <stop offset="1" stopColor={glass[1]} />
        </linearGradient>
        <linearGradient id={`${id}-cap`} x1="0" x2="1">
          <stop offset="0" stopColor="#0f2624" />
          <stop offset=".45" stopColor="#1f4b47" />
          <stop offset="1" stopColor="#0f2624" />
        </linearGradient>
        <linearGradient id={`${id}-shine`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* bulb */}
      <rect x="44" y="4" width="32" height="44" rx="16" fill={`url(#${id}-cap)`} />
      {/* collar */}
      <rect x="36" y="44" width="48" height="34" rx="6" fill={`url(#${id}-cap)`} />
      <rect x="36" y="52" width="48" height="2" fill="#fff" opacity=".12" />
      <rect x="36" y="60" width="48" height="2" fill="#fff" opacity=".12" />
      {/* neck + body */}
      <path d="M44 78h32v10c0 6 20 10 20 26v128c0 8-6 14-14 14H38c-8 0-14-6-14-14V114c0-16 20-20 20-26V78Z" fill={`url(#${id}-glass)`} />
      {/* label */}
      <rect x="30" y="136" width="60" height="88" rx="6" fill="#fbfaf7" />
      <text x="60" y="160" textAnchor="middle" fontFamily="var(--font-fraunces), serif" fontSize="15" fontWeight="600" fill="#173a37" letterSpacing=".5">Avelyn</text>
      <line x1="44" y1="168" x2="76" y2="168" stroke="#6f8878" strokeWidth="1" />
      <text x="60" y="183" textAnchor="middle" fontFamily="var(--font-manrope), sans-serif" fontSize="6.5" fontWeight="700" fill="#56695d" letterSpacing="1.4">{label.toUpperCase()}</text>
      <text x="60" y="212" textAnchor="middle" fontFamily="var(--font-manrope), sans-serif" fontSize="6" fill="#5d5866" letterSpacing="1">30 ML</text>
      {/* sprig */}
      <path d="M60 192v12M60 196c-3-1-5-3-5-5M60 199c3-1 5-3 5-5" stroke="#6f8878" strokeWidth="1" fill="none" strokeLinecap="round" />
      {/* shine */}
      <rect x="32" y="96" width="9" height="150" rx="4.5" fill={`url(#${id}-shine)`} opacity=".7" />
    </svg>
  );
}
