"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { nav, navDetails } from "@/lib/site";
import { Logo } from "./logo";
import { ButtonLink } from "./ui";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation (render-time state reset, no effect needed).
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // After navigating from a dropdown link, release focus so the panel closes.
  useEffect(() => {
    const el = document.activeElement;
    if (el instanceof HTMLElement && el.closest("header nav")) el.blur();
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={clsx(
          "mx-auto flex h-[72px] max-w-7xl items-center justify-between rounded-full pl-6 pr-2.5 transition-all duration-500 sm:pl-8",
          scrolled || open
            ? "bg-white/95 shadow-[0_14px_40px_-18px_rgba(80,45,30,.22)] backdrop-blur-xl"
            : "bg-white/80 shadow-[0_14px_40px_-22px_rgba(80,45,30,.18)] backdrop-blur",
        )}
      >
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 p-1 lg:flex">
          {nav.map((item) => {
            const details = navDetails[item.href];
            return (
              <div key={item.href} className="group/nav relative">
                <Link
                  href={item.href}
                  className={clsx(
                    "relative flex items-center gap-1 rounded-full px-4 py-2 text-[13px] font-bold uppercase tracking-[0.14em] transition-colors",
                    isActive(item.href) ? "text-sage-700" : "text-plum-900 hover:text-sage-700 group-focus-within/nav:text-sage-700",
                  )}
                >
                  {isActive(item.href) && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-x-4 bottom-0.5 h-px bg-sage-700"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                  {details && <ChevronDown aria-hidden className="relative size-3.5 transition-transform duration-300 group-hover/nav:rotate-180 group-focus-within/nav:rotate-180" />}
                </Link>
                {details && (
                  /* pt bridges the gap so the panel stays open while the pointer moves onto it */
                  <div className="invisible absolute left-1/2 top-full w-[560px] -translate-x-1/2 translate-y-2 pt-5 opacity-0 transition-all duration-300 group-focus-within/nav:visible group-focus-within/nav:translate-y-0 group-focus-within/nav:opacity-100 group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100">
                    <div className="grid grid-cols-[200px_1fr] overflow-hidden rounded-[20px] bg-white shadow-[0_24px_60px_-20px_rgba(80,45,30,.35)] ring-1 ring-plum-900/5">
                      <div className="bg-plum-100 p-6">
                        <p className="font-display text-[1.7rem] leading-tight text-plum-900">{details.title}</p>
                        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{details.blurb}</p>
                      </div>
                      <ul className="p-2.5">
                        {details.links.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} className="group/link flex items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-plum-50 focus-visible:bg-plum-50">
                              <span>
                                <span className="block font-semibold text-plum-900 group-hover/link:text-sage-700">{l.label}</span>
                                <span className="block text-[13px] text-ink-soft">{l.hint}</span>
                              </span>
                              <ArrowRight className="size-4 shrink-0 text-sage-700 opacity-0 transition-all duration-300 group-hover/link:translate-x-0.5 group-hover/link:opacity-100" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <ButtonLink href="/contact?type=consultation">Book a consultation</ButtonLink>
          </span>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid size-11 place-items-center rounded-full bg-sage-100 text-plum-800 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-4xl bg-white p-3 shadow-2xl ring-1 ring-plum-900/5 lg:hidden"
          >
            {nav.map((item, i) => (
              <motion.div key={item.href} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                <Link
                  href={item.href}
                  className={clsx(
                    "flex items-center justify-between rounded-3xl px-5 py-4 font-display text-3xl",
                    isActive(item.href) ? "bg-plum-100 text-plum-900" : "text-plum-800",
                  )}
                >
                  <span>
                    {item.label}
                    {navDetails[item.href] && <span className="mt-1 block font-sans text-sm text-ink-soft">{navDetails[item.href].links.map((l) => l.label).join(" · ")}</span>}
                  </span>
                  <span className="font-sans text-sm font-semibold text-sage-600">0{i + 1}</span>
                </Link>
              </motion.div>
            ))}
            <div className="grid grid-cols-2 gap-2 p-2 pt-3">
              <ButtonLink href="/contact?type=consultation">Book a consultation</ButtonLink>
              <ButtonLink href="/products#enquire" variant="secondary">Buy Products</ButtonLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
