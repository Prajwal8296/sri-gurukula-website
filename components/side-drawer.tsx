"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { school, nav } from "@/lib/site";

function Chevron({ open = false }: { open?: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SideDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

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

  useEffect(() => {
    if (!open) setOpenGroup(null);
  }, [open]);

  if (!open) return null;

  return createPortal(
    (
    <div className="fixed inset-0 z-[60] xl:hidden">
      <div
        className="absolute inset-0 bg-black/40 motion-safe:animate-[fade-in_200ms_ease-out]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        id="side-drawer"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="absolute inset-y-0 right-0 flex w-[min(20rem,85vw)] flex-col bg-white shadow-2xl overscroll-contain motion-safe:animate-[drawer-in_250ms_ease-out]"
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

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-4 py-4">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className="w-full flex items-center justify-between px-3 py-3 text-sm font-medium uppercase tracking-wide text-ink"
                      aria-expanded={openGroup === item.label}
                      onClick={() => setOpenGroup(openGroup === item.label ? null : item.label)}
                    >
                      {item.label}
                      <Chevron open={openGroup === item.label} />
                    </button>
                    {openGroup === item.label ? (
                      <ul className="pl-4 pb-2">
                        <li>
                          <Link href={item.href} onClick={onClose} className="block px-3 py-2 text-sm font-medium text-brand">
                            Overview
                          </Link>
                        </li>
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link href={child.href} onClick={onClose} className="block px-3 py-2 text-sm text-ink/70">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </>
                ) : (
                  <Link href={item.href} onClick={onClose} className="block px-3 py-3 text-sm font-medium uppercase tracking-wide text-ink">
                    {item.label}
                  </Link>
                )}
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
            Admission Enquiry
          </Link>
          <a href={`tel:${school.phones[0].replace(/\s/g, "")}`} className="block text-center text-xs text-ink/60">
            {school.phones[0]}
          </a>
        </div>
      </div>
    </div>
    ),
    document.body
  );
}
