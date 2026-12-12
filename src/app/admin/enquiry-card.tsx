"use client";

import { useState, useTransition } from "react";
import clsx from "clsx";
import { CalendarHeart, ChevronDown, Mail, MapPin, MessageCircle, Package, Phone, ShoppingBag, Trash2 } from "lucide-react";
import type { Enquiry, EnquiryStatus } from "@/lib/db";
import { removeEnquiry, saveNotes, setStatus } from "@/app/actions/admin";

const statusStyle: Record<EnquiryStatus, string> = {
  new: "bg-amber-100 text-amber-800 ring-amber-200",
  contacted: "bg-sky-100 text-sky-800 ring-sky-200",
  confirmed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  closed: "bg-plum-100 text-plum-800 ring-plum-200",
};

const typeIcon = { consultation: CalendarHeart, purchase: ShoppingBag, general: MessageCircle };
const productName: Record<string, string> = { "avelyn-hair-oil": "Avelyn Hair Oil", "avelyn-hair-care-duo": "Avelyn Hair Care Duo" };
const timeLabel: Record<string, string> = { morning: "Morning", afternoon: "Afternoon", evening: "Evening", flexible: "Flexible" };

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(new Date(iso));
}

export function EnquiryCard({ enquiry: e }: { enquiry: Enquiry }) {
  const [open, setOpen] = useState(e.status === "new");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [pending, start] = useTransition();
  const Icon = typeIcon[e.type];
  const waNumber = e.phone.replace(/[^0-9]/g, "");

  const summary =
    e.type === "purchase"
      ? `${productName[e.product ?? ""] ?? e.product} × ${e.quantity}`
      : e.type === "consultation"
        ? `${e.visit === "follow-up" ? "Follow-up" : "First consultation"} · ${timeLabel[e.preferred_time ?? ""] ?? "Any time"}`
        : e.message?.slice(0, 70);

  return (
    <article className={clsx("overflow-hidden rounded-[20px] bg-white shadow-soft transition-opacity", pending && "opacity-60")}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center gap-4 p-5 text-left sm:p-6">
        <span className={clsx("grid size-12 shrink-0 place-items-center rounded-2xl", e.type === "purchase" ? "bg-plum-100 text-plum-800" : "bg-sage-100 text-sage-700")}>
          <Icon className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold text-plum-900">{e.name}</p>
            <span className={clsx("rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ring-1", statusStyle[e.status])}>{e.status}</span>
          </div>
          <p className="mt-0.5 truncate text-sm text-ink-soft">{summary}</p>
        </div>
        <div className="hidden text-right sm:block">
          <p className="font-mono text-xs text-plum-800">{e.reference}</p>
          <p className="mt-0.5 text-xs text-ink-soft">{formatDate(e.created_at)}</p>
        </div>
        <ChevronDown className={clsx("size-5 shrink-0 text-plum-800 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="grid gap-6 border-t border-plum-100 p-5 sm:p-6 lg:grid-cols-2">
          <div className="space-y-4">
            <p className="font-mono text-xs text-plum-800 sm:hidden">{e.reference} · {formatDate(e.created_at)}</p>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-3"><Phone className="size-4 text-plum-400" /><a href={`tel:${e.phone}`} className="font-medium text-plum-900 hover:underline">{e.phone}</a></li>
              {e.email && <li className="flex items-center gap-3"><Mail className="size-4 text-plum-400" /><a href={`mailto:${e.email}`} className="font-medium text-plum-900 hover:underline">{e.email}</a></li>}
              {e.product && <li className="flex items-center gap-3"><Package className="size-4 text-plum-400" />{productName[e.product] ?? e.product} × {e.quantity}</li>}
              {e.location && <li className="flex items-center gap-3"><MapPin className="size-4 text-plum-400" />{e.location}</li>}
              {e.type === "consultation" && <li className="flex items-center gap-3"><CalendarHeart className="size-4 text-plum-400" />{e.visit === "follow-up" ? "Follow-up" : "First consultation"} · prefers {timeLabel[e.preferred_time ?? ""]?.toLowerCase() ?? "any time"}</li>}
            </ul>
            {e.message && <p className="whitespace-pre-wrap rounded-2xl bg-cream p-4 text-sm leading-relaxed text-ink">{e.message}</p>}
            <div className="flex flex-wrap gap-2">
              <a href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-2 rounded-full bg-[#1f9e52] px-4 text-[13px] font-semibold text-white hover:bg-[#188244]">
                <MessageCircle className="size-3.5" /> WhatsApp
              </a>
              <a href={`tel:${e.phone}`} className="inline-flex h-9 items-center gap-2 rounded-full bg-white px-4 text-[13px] font-semibold text-plum-900 ring-1 ring-plum-900/15 hover:ring-sage-700">
                <Phone className="size-3.5" /> Call
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold text-plum-900">Status</p>
              <div className="mt-2 grid grid-cols-4 gap-1 rounded-2xl bg-plum-50 p-1">
                {(["new", "contacted", "confirmed", "closed"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    disabled={pending}
                    onClick={() => start(() => { const f = new FormData(); f.set("id", String(e.id)); f.set("status", s); return setStatus(f); })}
                    className={clsx("rounded-xl py-2 text-[13px] font-semibold capitalize transition-colors", e.status === s ? "bg-sage-700 text-white" : "text-plum-800 hover:bg-white")}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <form action={(f) => start(() => saveNotes(f))}>
              <input type="hidden" name="id" value={e.id} />
              <label className="text-sm font-semibold text-plum-900" htmlFor={`notes-${e.id}`}>Private notes <span className="font-normal text-ink-soft">(only you see these)</span></label>
              <textarea
                id={`notes-${e.id}`}
                name="notes"
                rows={3}
                defaultValue={e.notes ?? ""}
                placeholder="e.g. Called on Monday, confirmed Thursday 11am…"
                className="mt-2 w-full resize-none rounded-2xl bg-plum-50 p-3 text-sm ring-1 ring-plum-100 focus:outline-none focus:ring-2 focus:ring-sage-700"
              />
              <div className="mt-2 flex items-center justify-between">
                <button disabled={pending} className="rounded-full bg-sage-700 px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-sage-800">Save notes</button>
                {confirmDelete ? (
                  <span className="flex items-center gap-2 text-xs">
                    <span className="text-ink-soft">Delete permanently?</span>
                    <button type="button" onClick={() => start(() => { const f = new FormData(); f.set("id", String(e.id)); return removeEnquiry(f); })} className="rounded-full bg-red-600 px-3 py-1.5 font-bold text-white">Delete</button>
                    <button type="button" onClick={() => setConfirmDelete(false)} className="font-semibold text-plum-700">Cancel</button>
                  </span>
                ) : (
                  <button type="button" onClick={() => setConfirmDelete(true)} className="flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:underline">
                    <Trash2 className="size-3.5" /> Delete
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </article>
  );
}
