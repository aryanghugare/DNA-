"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import clsx from "clsx";
import { reviews, sampleReviews, type Review } from "@/lib/site";
import { Eyebrow } from "./ui";
import { Reveal } from "./reveal";
import { Sprig } from "./decor";

/**
 * Testimonial slider: one review at a time, with dots and arrows. No auto-advance,
 * so people can read at their own pace.
 * Shows real reviews from `reviews` in src/lib/site.ts. Sample cards appear only in
 * local development; on the live site the section is hidden until real reviews exist.
 */
export function Reviews() {
  const isPreview = reviews.length === 0 && process.env.NODE_ENV !== "production";
  const items: Review[] = reviews.length ? reviews : isPreview ? sampleReviews : [];
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  if (!items.length) return null;
  const r = items[i];
  const go = (d: number) => setI((n) => (n + d + items.length) % items.length);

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

        <div
          className="relative mx-auto mt-14 max-w-3xl"
        >
          <div className="relative rounded-[20px] bg-white px-8 pb-10 pt-16 text-center shadow-soft sm:px-16">
            <span aria-hidden className="absolute -top-8 left-1/2 grid size-16 -translate-x-1/2 place-items-center rounded-full bg-sage-700 font-display text-5xl leading-[1.15] text-white">
              &ldquo;
            </span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={i}
                initial={reduce ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                aria-live="polite"
              >
                {r.rating && (
                  <span className="flex justify-center gap-1" role="img" aria-label={`${r.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className={clsx("size-5", n <= r.rating! ? "fill-amber-400 text-amber-400" : "text-plum-200")} />
                    ))}
                  </span>
                )}
                <blockquote className="mt-6 text-xl leading-relaxed text-plum-900 sm:text-2xl">&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption className="mt-8">
                  <span className="block font-display text-2xl text-plum-900">{r.name}</span>
                  {r.context && <span className="mt-1 block text-sm text-ink-soft">{r.context}</span>}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {items.length > 1 && (
            <div className="mt-8 flex items-center justify-center gap-5">
              <button onClick={() => go(-1)} aria-label="Previous review" className="grid size-11 place-items-center rounded-full bg-white text-plum-900 shadow-soft transition-colors hover:bg-sage-700 hover:text-white">
                <ArrowLeft className="size-4" />
              </button>
              <div className="flex gap-2">
                {items.map((_, n) => (
                  <button
                    key={n}
                    onClick={() => setI(n)}
                    aria-label={`Show review ${n + 1}`}
                    aria-current={n === i}
                    className={clsx("h-2 rounded-full transition-all duration-500", n === i ? "w-8 bg-sage-700" : "w-2 bg-plum-200 hover:bg-plum-300")}
                  />
                ))}
              </div>
              <button onClick={() => go(1)} aria-label="Next review" className="grid size-11 place-items-center rounded-full bg-white text-plum-900 shadow-soft transition-colors hover:bg-sage-700 hover:text-white">
                <ArrowRight className="size-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
