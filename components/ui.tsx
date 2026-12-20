import Link from "next/link";
import type { ReactNode } from "react";

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] ${tone === "dark" ? "text-gold" : "text-accent-strong"}`}>
      <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
      {eyebrow ? (
        <div className={align === "center" ? "flex justify-center" : ""}>
          <Eyebrow tone={light ? "dark" : "light"}>{eyebrow}</Eyebrow>
        </div>
      ) : null}
      <h2 className={`mt-4 font-display text-3xl sm:text-4xl leading-[1.15] ${light ? "text-white" : "text-brand-strong"}`}>
        {title}
      </h2>
      {lede ? (
        <p className={`mt-4 text-base leading-relaxed ${light ? "text-white/70" : "text-ink/70"}`}>{lede}</p>
      ) : null}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <section className="bg-brand text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:py-20">
        <Eyebrow tone="dark">{eyebrow}</Eyebrow>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl leading-[1.1] max-w-3xl">{title}</h1>
        {lede ? <p className="mt-5 max-w-2xl text-white/75 leading-relaxed">{lede}</p> : null}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="on-dark bg-brand">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div>
          <Eyebrow tone="dark">Admissions open</Eyebrow>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-white leading-[1.15]">
            Come and see the campus for yourself.
          </h2>
          <p className="mt-3 text-white/70 max-w-xl">
            Book a campus visit or send an admission enquiry. Our team will walk you through programmes, hostel life and fees.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/admissions"
            className="inline-flex items-center h-12 px-6 rounded-full bg-accent-strong text-white text-sm font-medium hover:bg-accent-deep transition-colors"
          >
            Admission Enquiry
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center h-12 px-6 rounded-full border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors"
          >
            Book a Campus Visit
          </Link>
        </div>
      </div>
    </section>
  );
}
