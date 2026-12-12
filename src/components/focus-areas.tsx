"use client";

import { useState } from "react";
import clsx from "clsx";
import { BookOpenText, ClipboardList, Plus, UserRound } from "lucide-react";

/** Dr. Neha's focus areas: hover (desktop) or tap (phone) a row to read more. */
const areas = [
  {
    title: "Detailed case-taking",
    icon: ClipboardList,
    body: "Your first consultation takes about 60–90 minutes. Dr. Neha asks about your concerns, your health history and how you feel day to day, so she understands you as a whole person before anything else.",
  },
  {
    title: "Individualised homoeopathic consultation",
    icon: UserRound,
    body: "Guidance is based on your own case, not a one-size-fits-all approach. Follow-up appointments are arranged according to your needs.",
  },
  {
    title: "Patient education",
    icon: BookOpenText,
    body: "She explains the consultation process and your options in clear, simple language, so you can make informed decisions and ask questions at any point.",
  },
];

export function FocusAreas() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="mt-4 space-y-3">
      {areas.map(({ title, icon: Icon, body }, i) => {
        const isOpen = open === i;
        return (
          <li
            key={title}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpen(i); }}
            className={clsx(
              "overflow-hidden rounded-[20px] bg-white transition-shadow duration-500",
              isOpen ? "shadow-[0_18px_40px_-18px_rgba(80,45,30,.3)]" : "shadow-soft",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`focus-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center gap-4 px-5 py-4 text-left"
            >
              <span className={clsx("grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300", isOpen ? "bg-sage-700 text-white" : "bg-sage-100 text-sage-700")}>
                <Icon className="size-[18px]" />
              </span>
              <span className="flex-1 text-lg font-semibold text-plum-900">{title}</span>
              <Plus className={clsx("size-5 shrink-0 text-sage-700 transition-transform duration-300", isOpen && "rotate-45")} />
            </button>
            {/* grid-rows trick animates height smoothly */}
            <div id={`focus-${i}`} className={clsx("grid transition-[grid-template-rows] duration-500 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <p className="px-5 pb-5 pl-[76px] leading-relaxed text-ink-soft">{body}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
