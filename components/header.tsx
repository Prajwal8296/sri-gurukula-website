"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { nav } from "@/lib/site";
import { SideDrawer } from "@/components/side-drawer";
import { ScrollProgress } from "@/components/motion";
import { useLang } from "@/components/lang-provider";

export function Header({ contact }: { contact: { phones: string[]; email: string } }) {
  const { navLabel, t } = useLang();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);


  return (
    <>
      <ScrollProgress />
      <header ref={headerRef} className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-brand/10">
      {/* utility bar */}
      <div className="bg-brand text-white text-xs sm:text-[13px]">
        <div className="mx-auto max-w-7xl px-4 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            {contact.phones.map((phone, i) => (
              <a
                key={phone}
                className={i === 0 ? "hover:text-gold transition-colors" : "hidden sm:inline hover:text-gold transition-colors"}
                href={`tel:${phone.replace(/\s/g, "")}`}
              >
                {phone}
              </a>
            ))}
          </div>
          <span className="flex min-w-0 items-center gap-4">
            <a className="hover:text-gold transition-colors truncate" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </span>
        </div>
      </div>

      {/* main nav */}
      <div className="mx-auto max-w-7xl px-4 h-18 sm:h-20 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center shrink-0" aria-label="Sri Gurukula home">
          <Image src="/images/logo.png" alt="Sri Gurukula International Residential School" width={1600} height={413} className="h-10 sm:h-12 w-auto" priority />
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="whitespace-nowrap px-2 py-2 text-xs xl:px-3 xl:text-[13px] font-medium uppercase tracking-wide text-ink hover:text-brand transition-colors"
            >
              {navLabel(item.label, item.href)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/admissions"
            className="btn btn-primary hidden sm:inline-flex lg:hidden xl:inline-flex shrink-0 whitespace-nowrap"
          >
            {t("admissionEnquiry")}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand/15 text-brand"
            aria-expanded={open}
            aria-controls="side-drawer"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div className="hidden lg:block border-t border-brand/10 bg-mist/80">
        <nav aria-label="More school pages" className="mx-auto flex max-w-7xl items-center gap-8 px-4">
          {[
            { label: "Results & Toppers", href: "/results" },
            { label: "Alumni", href: "/alumni" },
            { label: "Transport Routes", href: "/transport" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-brand-strong/80 hover:text-accent-strong transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <SideDrawer
        open={open}
        onClose={() => {
          setOpen(false);
          menuButtonRef.current?.focus({ preventScroll: true });
        }}
      />
      </header>
    </>
  );
}
