import { Star } from "lucide-react";
import { reviews, sampleReviews, type Review } from "@/lib/site";
import { Eyebrow } from "./ui";
import { Reveal } from "./reveal";
import { Sprig } from "./decor";

/**
 * Patient reviews, all visible side by side (no slider to click through).
 * Shows real reviews from `reviews` in src/lib/site.ts. Sample cards appear only in
 * local development; on the live site the section is hidden until real reviews exist.
 */
export function Reviews() {
  const isPreview = reviews.length === 0 && process.env.NODE_ENV !== "production";
  const items: Review[] = reviews.length ? reviews : isPreview ? sampleReviews : [];
  if (!items.length) return null;

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <Sprig className="absolute -left-10 top-10 hidden w-56 text-plum-900/15 lg:block" />
      <div className="container-page">
        {isPreview && (
          <p className="mx-auto mb-10 max-w-3xl rounded-2xl border border-dashed border-sage-400 bg-sage-50 px-5 py-3 text-center text-sm text-sage-800">
            Preview only: sample reviews are shown in development. Add real reviews in <code>src/lib/site.ts</code>; this section stays hidden on the live site until you do.
          </p>
        )}
        <Reveal className="text-center">
          <Eyebrow>Patient reviews</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-[1.15] text-plum-900 sm:text-[3.25rem]">What patients say</h2>
        </Reveal>

        <ul className={`mt-16 grid gap-x-6 gap-y-14 ${items.length === 1 ? "mx-auto max-w-xl" : items.length === 2 ? "mx-auto max-w-4xl md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"}`}>
          {items.map((r, i) => (
            <Reveal as="li" key={`${r.name}-${i}`} delay={(i % 3) * 0.1}>
              <figure className="relative flex h-full flex-col rounded-[20px] bg-white px-7 pb-8 pt-12 text-center shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-20px_rgba(80,45,30,.28)]">
                <span aria-hidden className="absolute -top-6 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full bg-sage-700 font-display text-4xl leading-none text-white">
                  &ldquo;
                </span>
                {r.rating && (
                  <span className="flex justify-center gap-1" role="img" aria-label={`${r.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className={`size-4 ${n <= r.rating! ? "fill-amber-400 text-amber-400" : "text-plum-200"}`} />
                    ))}
                  </span>
                )}
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-plum-900">&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 border-t border-plum-900/10 pt-5">
                  <span className="block font-display text-2xl text-plum-900">{r.name}</span>
                  {r.context && <span className="mt-1 block text-sm text-ink-soft">{r.context}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
