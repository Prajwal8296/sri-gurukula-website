"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { nav } from "@/lib/site";
import { SideDrawer } from "@/components/side-drawer";
import { ScrollProgress } from "@/components/motion";

function Chevron({ open = false }: { open?: boolean }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Header({ contact }: { contact: { phones: string[]; email: string } }) {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close desktop dropdowns on Escape or outside click.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenGroup(null);
    };
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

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
          <a className="hover:text-gold transition-colors truncate" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </div>
      </div>

      {/* main nav */}
      <div className="mx-auto max-w-7xl px-4 h-18 sm:h-20 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center shrink-0" aria-label="Sri Gurukula home">
          <Image src="/images/logo.png" alt="Sri Gurukula International Residential School" width={1600} height={413} className="h-10 sm:h-12 w-auto" priority />
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Main">
          {nav.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const isOpen = openGroup === item.label || hovered === item.label;
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => {
                  // Touch screens synthesise mouseenter on tap; only hover-capable pointers should open on hover.
                  if (hasChildren && window.matchMedia("(hover: hover)").matches) setHovered(item.label);
                }}
                onMouseLeave={() => setHovered(null)}
              >
                {hasChildren ? (
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`menu-${item.label.toLowerCase().replace(/\W+/g, "-")}`}
                    onClick={() => {
                      setHovered(null);
                      setOpenGroup(openGroup === item.label ? null : item.label);
                    }}
                    className="flex items-center gap-1 px-2 py-2 text-xs xl:px-3 xl:text-[13px] font-medium uppercase tracking-wide text-ink hover:text-brand transition-colors"
                  >
                    {item.label}
                    <Chevron open={isOpen} />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 px-2 py-2 text-xs xl:px-3 xl:text-[13px] font-medium uppercase tracking-wide text-ink hover:text-brand transition-colors"
                  >
                    {item.label}
                  </Link>
                )}

                {hasChildren ? (
                  <div
                    id={`menu-${item.label.toLowerCase().replace(/\W+/g, "-")}`}
                    className={`absolute left-0 top-full pt-2 transition-[opacity,transform,visibility] duration-200 ${
                      isOpen ? "visible opacity-100 translate-y-0" : "invisible opacity-0 translate-y-1"
                    }`}
                  >
                    <ul className="w-64 bg-white border border-brand/10 shadow-xl shadow-brand/5 rounded-sm py-2">
                      <li>
                        <Link
                          href={item.href}
                          onClick={() => setOpenGroup(null)}
                          className="block px-4 py-2 text-sm font-medium text-brand hover:bg-mist transition-colors"
                        >
                          Overview
                        </Link>
                      </li>
                      {item.children!.map((child) => (
                        <li key={child.label}>
                          <Link
                            href={child.href}
                            onClick={() => setOpenGroup(null)}
                            className="block px-4 py-2 text-sm text-ink/80 hover:text-brand hover:bg-mist transition-colors"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/admissions"
            className="hidden sm:inline-flex lg:hidden xl:inline-flex items-center justify-center h-11 px-5 rounded-full bg-accent-strong text-white text-sm font-medium hover:bg-accent-deep transition-colors"
          >
            Admission Enquiry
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
