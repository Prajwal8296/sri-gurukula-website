"use client";

import { useEffect, useState } from "react";

export type Section = { id: string; label: string };

export function SectionNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState<string | null>(sections[0]?.id ?? null);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <aside aria-label="On this page" className="hidden lg:block sticky top-44 self-start">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink/50">On this page</p>
      <nav aria-label="Sections of this page" className="mt-3 border-l border-brand/15">
        <ul className="space-y-0.5">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={() => setActive(s.id)}
                aria-current={active === s.id ? "true" : undefined}
                className={`block -ml-px border-l-2 py-1.5 pl-4 text-sm transition-colors ${
                  active === s.id
                    ? "border-accent-strong font-medium text-brand"
                    : "border-transparent text-ink/60 hover:text-brand"
                }`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
