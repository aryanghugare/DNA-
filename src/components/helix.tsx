import clsx from "clsx";

/**
 * A pure-CSS 3D double helix. Each rung rotates around the Y axis with a staggered delay,
 * which produces the twisting-strand effect without any JavaScript.
 */
export function Helix({ rungs = 18, className }: { rungs?: number; className?: string }) {
  return (
    <div className={clsx("helix [perspective:900px]", className)} aria-hidden>
      {Array.from({ length: rungs }, (_, i) => (
        <div
          key={i}
          className="helix-rung"
          style={{ animationDelay: `${(-i * 4) / rungs}s` }}
        >
          <span className="helix-dot helix-dot-a" />
          <span className="helix-bar" />
          <span className="helix-dot helix-dot-b" />
        </div>
      ))}
      <style>{`
        .helix { display:flex; flex-direction:column; align-items:center; gap:var(--gap, 12px); transform-style:preserve-3d; }
        .helix-rung { position:relative; display:flex; align-items:center; width:var(--w, 150px); height:14px; transform-style:preserve-3d; animation: helix-spin 4s linear infinite; }
        .helix-bar { flex:1; height:2px; margin-inline:4px; background:linear-gradient(90deg, rgba(233,240,237,.55), rgba(228,215,200,.55)); border-radius:2px; }
        .helix-dot { width:14px; height:14px; border-radius:999px; flex:none; }
        .helix-dot-a { background:#e9f0ed; box-shadow:0 0 18px rgba(233,240,237,.6); }
        .helix-dot-b { background:#e4d7c8; box-shadow:0 0 18px rgba(228,215,200,.6); }
        @keyframes helix-spin { from { transform: rotateY(0deg); } to { transform: rotateY(360deg); } }
      `}</style>
    </div>
  );
}
