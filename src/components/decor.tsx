import clsx from "clsx";

/** Faint flowing lines used behind page heroes. */
export function LinePattern({ className }: { className?: string }) {
  const lines = Array.from({ length: 14 }, (_, i) => i);
  return (
    <svg aria-hidden className={className} viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" fill="none">
      {lines.map((i) => (
        <path
          key={i}
          d={`M-40 ${60 + i * 38} C 260 ${10 + i * 38}, 420 ${140 + i * 38}, 720 ${70 + i * 38} S 1180 ${10 + i * 38}, 1480 ${90 + i * 38}`}
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

/** Hand-drawn line-art sprig of leaves. */
export function Sprig({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 220 220" fill="none" className={clsx(className, flip && "-scale-x-100")}>
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 200 C 70 150, 110 110, 190 30" />
        <path d="M78 150 C 52 140, 40 112, 46 92 C 70 100, 84 124, 78 150 Z" />
        <path d="M78 150 C 62 128, 58 108, 46 92" />
        <path d="M104 120 C 112 94, 136 78, 158 80 C 152 104, 130 120, 104 120 Z" />
        <path d="M104 120 C 122 106, 140 92, 158 80" />
        <path d="M126 96 C 110 76, 110 50, 122 34 C 138 50, 140 76, 126 96 Z" />
        <path d="M126 96 C 124 74, 124 54, 122 34" />
        <path d="M152 68 C 160 50, 178 42, 196 46 C 188 62, 170 72, 152 68 Z" />
        <path d="M56 178 C 34 176, 18 160, 16 142 C 36 144, 52 158, 56 178 Z" />
      </g>
    </svg>
  );
}

/** Small filled leaves accent in coral/blush. */
export function Petals({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 120" className={className}>
      <path d="M60 110 C 40 90, 36 60, 52 30 C 62 54, 66 84, 60 110 Z" fill="currentColor" opacity=".55" />
      <path d="M60 110 C 74 86, 92 72, 112 70 C 104 92, 84 106, 60 110 Z" fill="currentColor" opacity=".35" />
      <path d="M60 110 C 44 96, 22 88, 6 90 C 16 106, 38 114, 60 110 Z" fill="currentColor" opacity=".25" />
    </svg>
  );
}

/** Hand-drawn underline swash to place under a word. */
export function Swash({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" fill="none" className={className}>
      <path d="M3 14 C 70 4, 160 2, 297 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
