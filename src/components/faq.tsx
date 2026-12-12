import { Plus } from "lucide-react";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-plum-200/80 rounded-4xl bg-white px-6 ring-1 ring-plum-900/5 sm:px-8">
      {items.map((f, i) => (
        <details key={f.q} className="group py-2" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <span className="text-lg font-semibold text-plum-900">{f.q}</span>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-plum-100 text-plum-700 transition-all duration-300 group-open:rotate-45 group-open:bg-sage-700 group-open:text-white">
              <Plus className="size-4" />
            </span>
          </summary>
          <p className="pb-6 pr-12 leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
