import { Reveal } from "./reveal";

/** Every question and answer visible at once: nothing to open or click. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="gap-6 md:columns-2">
      {items.map((f, i) => (
        <Reveal key={f.q} delay={(i % 2) * 0.08} className="mb-6 break-inside-avoid">
          <div className="rounded-[20px] bg-white p-7 shadow-soft">
            <h3 className="flex gap-3 text-lg font-semibold leading-snug text-plum-900">
              <span aria-hidden className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-sage-100 text-sm font-bold text-sage-700">?</span>
              {f.q}
            </h3>
            <p className="mt-3 pl-10 leading-relaxed text-ink-soft">{f.a}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
