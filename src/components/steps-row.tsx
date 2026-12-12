"use client";

import { motion, useReducedMotion } from "motion/react";
import { consultationSteps } from "@/lib/site";
import { stepDetails } from "@/lib/step-details";

/**
 * All four booking steps visible at once (no clicking needed), SurgeonTNC
 * "work process" style. A line draws across as the cards appear in turn.
 */
export function StepsRow() {
  const reduce = useReducedMotion();
  return (
    <div className="relative">
      {/* connecting line behind the number badges (desktop) */}
      <motion.span
        aria-hidden
        className="absolute left-[12%] right-[12%] top-7 hidden h-px origin-left border-t-2 border-dashed border-sage-400 lg:block"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {consultationSteps.map((s, i) => {
          const { icon: Icon, points } = stepDetails[i];
          return (
            <motion.li
              key={s.title}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: reduce ? 0 : 0.15 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col"
            >
              <span className="relative z-10 mx-auto grid size-14 place-items-center rounded-full bg-sage-700 text-lg font-semibold text-white shadow-[0_10px_24px_-10px_rgba(199,90,52,.6)] ring-8 ring-plum-100 transition-transform duration-500 group-hover:scale-110">
                {i + 1}
              </span>
              <div className="mt-6 flex flex-1 flex-col rounded-[20px] bg-white p-7 text-center shadow-soft transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_24px_50px_-20px_rgba(80,45,30,.28)]">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-sage-100 text-sage-700">
                  <Icon className="size-5" strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 font-display text-[1.85rem] leading-tight text-plum-900">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{s.body}</p>
                <ul className="mt-5 space-y-2 border-t border-plum-900/10 pt-5 text-left text-[15px] text-plum-900">
                  {points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-sage-600" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
