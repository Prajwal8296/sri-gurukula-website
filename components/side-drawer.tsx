"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { school, nav } from "@/lib/site";
import { useLang } from "@/components/lang-provider";

const extraLinks = [
  { label: "Results & Toppers", href: "/results" },
  { label: "Alumni", href: "/alumni" },
  { label: "Transport Routes", href: "/transport" },
  { label: "Downloads", href: "/downloads" },
];

export function SideDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { navLabel, t } = useLang();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const els = [...panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter(
        (el) => el.offsetParent !== null
      );
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      // If focus escaped the dialog (e.g. it sits on <body>), pull it back in.
      if (!panelRef.current.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
        return;
      }
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="drawer"
          className="fixed inset-0 z-[60] lg:hidden"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden="true" />
          <motion.div
            id="side-drawer"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute inset-y-0 right-0 flex w-[min(21rem,88vw)] flex-col bg-white shadow-2xl overscroll-contain"
            initial={reduceMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduceMotion ? undefined : { x: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
          >
            <div className="flex items-center justify-between gap-4 border-b border-brand/10 px-4 h-16 shrink-0">
              <Link href="/" onClick={onClose} aria-label="Sri Gurukula home">
                <Image src="/images/logo.png" alt="Sri Gurukula International Residential School" width={1600} height={413} className="h-8 w-auto" />
              </Link>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand/15 text-brand focus-visible:ring-2 focus-visible:ring-brand/50"
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-4 py-5">
              <ul className="space-y-1">
                {nav.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="block rounded-sm px-3 py-3 text-sm font-medium uppercase tracking-wide text-ink hover:bg-mist hover:text-brand transition-colors"
                    >
                      {navLabel(item.label, item.href)}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="mt-2 space-y-1 border-t border-brand/10 pt-3">
                {extraLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="block rounded-sm px-3 py-3 text-sm font-medium uppercase tracking-wide text-ink hover:bg-mist hover:text-brand transition-colors"
                    >
                      {navLabel(item.label, item.href)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-brand/10 px-4 py-4 space-y-3 shrink-0">
              <Link
                href="/admissions"
                onClick={onClose}
                className="flex items-center justify-center h-12 rounded-full bg-accent-strong text-white text-sm font-medium"
              >
                {t("admissionEnquiry")}
              </Link>
              <a href={`tel:${school.phones[0].replace(/\s/g, "")}`} className="block text-center text-xs text-ink/60">
                {school.phones[0]}
              </a>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
