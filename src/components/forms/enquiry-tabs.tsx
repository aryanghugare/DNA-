"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";
import clsx from "clsx";
import { CalendarHeart, Check, MessageCircle, ShoppingBag } from "lucide-react";
import { ConsultationForm } from "./consultation-form";
import { PurchaseForm } from "./purchase-form";
import { ContactForm } from "./contact-form";

const tabs = [
  { id: "consultation", label: "Book a consultation", hint: "Request an online appointment", icon: CalendarHeart },
  { id: "purchase", label: "Buy Products", hint: "Send a purchase enquiry", icon: ShoppingBag },
  { id: "general", label: "Ask a question", hint: "Anything else", icon: MessageCircle },
] as const;
type TabId = (typeof tabs)[number]["id"];

export function EnquiryTabs() {
  const params = useSearchParams();
  const fromUrl = params.get("type");
  const [tab, setTab] = useState<TabId>(tabs.some((t) => t.id === fromUrl) ? (fromUrl as TabId) : "consultation");
  return <EnquiryTabsView tab={tab} setTab={setTab} product={params.get("product") ?? undefined} />;
}

export function EnquiryTabsView({ tab, setTab, product }: { tab: TabId; setTab: (t: TabId) => void; product?: string }) {
  return (
    <div>
      <p id="enquiry-type" className="text-sm font-semibold text-plum-900">What would you like to do?</p>
      <div role="tablist" aria-labelledby="enquiry-type" className="mt-3 grid gap-2 sm:grid-cols-3">
        {tabs.map(({ id, label, hint, icon: Icon }) => {
          const selected = tab === id;
          return (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setTab(id)}
              className={clsx(
                "relative flex items-center gap-3 rounded-2xl bg-white p-4 text-left ring-1 transition-all duration-200 sm:flex-col sm:items-start",
                selected ? "ring-2 ring-sage-700" : "ring-plum-900/10 hover:ring-plum-900/30",
              )}
            >
              <span className={clsx("grid size-9 shrink-0 place-items-center rounded-full transition-colors", selected ? "bg-sage-700 text-white" : "bg-plum-100 text-plum-800")}>
                <Icon className="size-4" />
              </span>
              <span>
                <span className="block font-semibold text-plum-900">{label}</span>
                <span className="block text-sm text-ink-soft">{hint}</span>
              </span>
              {selected && <Check className="absolute right-4 top-4 size-4 text-plum-800" aria-hidden />}
            </button>
          );
        })}
      </div>
      <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="mt-6 rounded-3xl bg-white p-6 ring-1 ring-plum-900/10 sm:p-9">
        <div role="tabpanel">
          {tab === "consultation" && <ConsultationForm />}
          {tab === "purchase" && <PurchaseForm defaultProduct={product} />}
          {tab === "general" && <ContactForm />}
        </div>
      </motion.div>
    </div>
  );
}

/** Static fallback shown while search params resolve. */
export function EnquiryTabsFallback() {
  const [tab, setTab] = useState<TabId>("consultation");
  return <EnquiryTabsView tab={tab} setTab={setTab} />;
}
