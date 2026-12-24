"use client";

import { useLang } from "@/components/lang-provider";

export function WhatsAppButton({ number }: { number: string }) {
  const { t } = useLang();
  const digits = number.replace(/\D/g, "");
  if (!digits) return null;
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(
    "Hello Sri Gurukula, I would like to know more about admissions."
  )}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with the school office on WhatsApp"
      className="fixed right-4 bottom-20 lg:right-6 lg:bottom-6 z-[55] inline-flex h-13 items-center gap-2 rounded-full bg-[#0f7a3d] px-4 text-white shadow-lg shadow-black/20 transition-transform hover:scale-[1.04] active:scale-95"
      style={{ minHeight: "3.25rem", paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
      <span className="hidden text-sm font-semibold sm:inline">{t("chatOffice")}</span>
    </a>
  );
}

export function MobileCallBar({ phone }: { phone: string }) {
  const { t } = useLang();
  if (!phone) return null;
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[54] grid grid-cols-2 border-t border-brand/15 bg-white lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={`tel:${phone.replace(/\s/g, "")}`}
        aria-label={`Call the school office at ${phone}`}
        className="flex h-14 items-center justify-center gap-2 bg-brand text-sm font-semibold text-white"
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        {t("callOffice")}
      </a>
      <a
        href="/admissions"
        className="flex h-14 items-center justify-center bg-accent-strong text-sm font-semibold text-white"
      >
        {t("admissionEnquiry")}
      </a>
    </div>
  );
}
