"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import clsx from "clsx";
import { consultationSteps } from "@/lib/site";
import { stepDetails } from "@/lib/step-details";

export function StepsExplorer() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const Icon = stepDetails[active].icon;

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <div role="tablist" aria-label="Consultation steps" className="flex flex-col lg:col-span-5">
        {consultationSteps.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.title}
              role="tab"
              id={`step-tab-${i}`}
              aria-selected={selected}
              aria-controls="step-panel"
              onClick={() => setActive(i)}
              className={clsx(
                "relative flex items-center gap-5 border-b border-plum-900/10 py-5 text-left transition-colors duration-300",
                selected ? "text-plum-900" : "text-ink-soft hover:text-plum-900",
              )}
            >
              <span
                className={clsx(
                  "grid size-9 shrink-0 place-items-center rounded-full text-sm font-semibold transition-colors duration-300",
                  selected ? "bg-sage-700 text-white" : "bg-white text-plum-700 ring-1 ring-plum-900/10",
                )}
              >
                {i + 1}
              </span>
              <span className="text-lg font-semibold">{s.title}</span>
              {selected && (
                <motion.span layoutId="step-line" className="absolute -bottom-px left-0 h-0.5 w-full bg-sage-700" transition={{ type: "spring", stiffness: 300, damping: 34 }} />
              )}
            </button>
          );
        })}
      </div>

      <div id="step-panel" role="tabpanel" aria-labelledby={`step-tab-${active}`} className="lg:col-span-7">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-3xl bg-white p-7 ring-1 ring-plum-900/10 sm:p-9"
          >
            <div className="flex items-center gap-3 text-sm font-semibold text-sage-700">
              <Icon className="size-5" /> Step {active + 1} of {consultationSteps.length}
            </div>
            <h3 className="mt-4 font-display text-3xl text-plum-900">{consultationSteps[active].title}</h3>
            <p className="mt-3 text-lg leading-relaxed text-ink-soft">{consultationSteps[active].body}</p>
            <ul className="mt-6 space-y-3 border-t border-plum-900/10 pt-6">
              {stepDetails[active].points.map((p) => (
                <li key={p} className="flex gap-3 text-plum-900">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sage-600" />
                  {p}
                </li>
              ))}
            </ul>
            {active < consultationSteps.length - 1 && (
              <button onClick={() => setActive(active + 1)} className="mt-8 text-sm font-semibold text-sage-700 underline decoration-sage-200 underline-offset-[6px] hover:decoration-plum-800">
                Next: {consultationSteps[active + 1].title}
              </button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
