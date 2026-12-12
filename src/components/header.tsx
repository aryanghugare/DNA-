"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/site";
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
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "relative rounded-full px-4 py-2 text-[13px] font-bold uppercase tracking-[0.14em] transition-colors",
                isActive(item.href) ? "text-sage-700" : "text-plum-900 hover:text-sage-700",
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
            </Link>
          ))}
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
                  {item.label}
                  <span className="text-sm font-sans font-semibold text-sage-600">0{i + 1}</span>
                </Link>
              </motion.div>
            ))}
            <div className="grid grid-cols-2 gap-2 p-2 pt-3">
              <ButtonLink href="/contact?type=consultation">Book a consultation</ButtonLink>
              <ButtonLink href="/products#enquire" variant="secondary">Buy Avelyn</ButtonLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
