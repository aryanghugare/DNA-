"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { CalendarHeart, ShoppingBag } from "lucide-react";

/**
 * Thumb-reach actions on phones (per the brief). It steps aside while a main
 * booking button is already on screen, so the same action is never shown twice.
 */
export function MobileCta() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setHidden(visible.size > 0);
    });
    const header = document.querySelector("header");
    document.querySelectorAll("[data-primary-cta]").forEach((el) => {
      if (!header?.contains(el)) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  if (pathname.startsWith("/contact")) return null;
  return (
    <div
      aria-hidden={hidden}
      className={clsx(
        "fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] transition-all duration-500 lg:hidden",
        hidden ? "pointer-events-none translate-y-full opacity-0" : "translate-y-0 opacity-100",
      )}
    >
      <div className="mx-auto flex max-w-md gap-2 rounded-full bg-white/95 p-1.5 shadow-[0_10px_30px_-12px_rgba(80,45,30,.35)] ring-1 ring-plum-900/10 backdrop-blur-xl">
        <Link tabIndex={hidden ? -1 : undefined} href="/contact?type=consultation" className="flex h-12 flex-[1.3] items-center justify-center gap-2 rounded-full bg-sage-700 text-sm font-semibold text-white">
          <CalendarHeart className="size-4" /> Book a consultation
        </Link>
        <Link tabIndex={hidden ? -1 : undefined} href="/products#enquire" className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-sm font-semibold text-plum-900">
          <ShoppingBag className="size-4" /> Buy Products
        </Link>
      </div>
    </div>
  );
}
