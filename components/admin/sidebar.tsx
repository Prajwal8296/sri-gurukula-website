"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const items = [
  { label: "Overview", href: "/admin" },
  { label: "Media", href: "/admin/media" },
  { label: "Enquiries", href: "/admin/enquiries", badge: true },
  { label: "Posts", href: "/admin/posts" },
  { label: "Content", href: "/admin/content" },
  { label: "Analytics", href: "/admin/analytics" },
  { label: "Settings", href: "/admin/settings" },
];

export function AdminSidebar({ newEnquiries = 0 }: { newEnquiries?: number }) {
  const pathname = usePathname();
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  async function logout() {
    setBusy(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="lg:sticky lg:top-24 self-start">
      <nav aria-label="Admin" className="flex gap-1 overflow-x-auto lg:flex-col lg:gap-1">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(item.href) ? "page" : undefined}
            className={`shrink-0 rounded-sm px-4 py-2.5 text-sm transition-colors ${
              isActive(item.href)
                ? "bg-brand text-white font-medium"
                : "text-ink/70 hover:bg-mist hover:text-brand"
            }`}
          >
            <span className="flex items-center gap-2">
              {item.label}
              {"badge" in item && item.badge && newEnquiries > 0 ? (
                <span aria-label={`${newEnquiries} new`} className="rounded-full bg-accent-strong px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums">
                  {newEnquiries}
                </span>
              ) : null}
            </span>
          </Link>
        ))}
      </nav>
      <div className="mt-4 flex gap-2 lg:flex-col">
        <Link
          href="/"
          className="flex-1 rounded-sm border border-brand/15 px-4 py-2.5 text-center text-sm text-brand transition-colors hover:bg-mist"
        >
          View site
        </Link>
        <button
          type="button"
          onClick={logout}
          disabled={busy}
          className="flex-1 rounded-sm border border-brand/15 px-4 py-2.5 text-sm text-brand transition-colors hover:bg-mist disabled:opacity-60"
        >
          {busy ? "Signing out…" : "Sign out"}
        </button>
      </div>
    </div>
  );
}
