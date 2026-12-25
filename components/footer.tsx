"use client";

import Image from "next/image";
import Link from "next/link";
import type { Content } from "@/lib/content/schema";
import { useLang } from "@/components/lang-provider";

const quickLinks = [
  { label: "Vision & Mission", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Hostel Facilities", href: "/residential" },
  { label: "Admissions", href: "/admissions" },
  { label: "Gallery", href: "/gallery" },
  { label: "News & Events", href: "/news" },
  { label: "Results & Toppers", href: "/results" },
  { label: "Alumni", href: "/alumni" },
  { label: "Transport Routes", href: "/transport" },
  { label: "Contact Us", href: "/contact" },
];

export function Footer({ school }: { school: Content["school"] }) {
  const { t } = useLang();
  return (
    <footer className="on-dark bg-forest text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image
            src="/images/logo.png"
            alt="Sri Gurukula International Residential School"
            width={1600}
            height={413}
            className="h-10 w-auto rounded-sm bg-white p-1.5"
          />
          <p className="mt-5 text-sm leading-relaxed text-white/70 max-w-sm">
            {school.tagline} A co-educational day and residential school at {school.address}, serving children aged 5 to 18 since {school.established}.
          </p>
          <p className="mt-3 text-xs uppercase tracking-widest text-gold">{school.affiliation}</p>
        </div>

        <div>
          <h2 className="font-display text-lg text-gold mb-4">{t("quickLinks")}</h2>
          <ul className="space-y-2.5 text-sm text-white/70">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg text-gold mb-4">{t("reachUs")}</h2>
          <ul className="space-y-3 text-sm text-white/70">
            <li>{school.address}</li>
            {school.phones.map((p) => (
              <li key={p}>
                <a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-white transition-colors">
                  {p}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${school.email}`} className="hover:text-white transition-colors break-all">
                {school.email}
              </a>
            </li>
            <li className="flex gap-4 pt-1">
              {school.socials.facebook ? (
                <a href={school.socials.facebook} target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">
                  Facebook
                </a>
              ) : null}
              {school.socials.instagram ? (
                <a href={school.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">
                  Instagram
                </a>
              ) : null}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 min-h-14 pt-3 pb-28 lg:pb-3 pr-28 lg:pr-56 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-white/60">
          <p>© Sri Gurukula International Residential School. All rights reserved.</p>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="text-white/30">·</span>
            <Link href="/contact" className="hover:text-white transition-colors">
              {school.address}
            </Link>
            {process.env.NEXT_PUBLIC_STATIC_EXPORT !== "1" ? (
              <>
                <span aria-hidden="true" className="text-white/30">·</span>
                <Link
                  href="/admin/login"
                  aria-label={t("officeLogin")}
                  className="text-white/60 hover:text-gold transition-colors"
                >
                  {t("office")}
                </Link>
              </>
            ) : null}
          </span>
        </div>
      </div>
    </footer>
  );
}
