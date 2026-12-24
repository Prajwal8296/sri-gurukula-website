"use client";

import { useState } from "react";
import type { Enquiry } from "@/lib/content/enquiries";

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }).format(d);
}

export function EnquiriesManager({ initial }: { initial: Enquiry[] }) {
  const [items, setItems] = useState(initial);
  const [confirming, setConfirming] = useState<string | null>(null);

  async function toggle(entry: Enquiry) {
    const next = entry.status === "new" ? "read" : "new";
    const res = await fetch(`/api/admin/enquiries/${entry.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    if (res.ok) {
      const { enquiry } = await res.json();
      setItems((list) => list.map((e) => (e.id === enquiry.id ? enquiry : e)));
    }
  }

  async function remove(id: string) {
    const res = await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
    if (res.ok) setItems((list) => list.filter((e) => e.id !== id));
    setConfirming(null);
  }

  if (!items.length) {
    return (
      <p className="rounded-sm border border-dashed border-brand/20 p-8 text-center text-sm text-ink/50">
        No enquiries yet. Admission enquiries from the website will appear here.
      </p>
    );
  }

  return (
    <ul className="space-y-4">
      {items.map((e) => (
        <li
          key={e.id}
          className={`rounded-sm border p-5 ${e.status === "new" ? "border-brand/30 bg-white shadow-sm" : "border-brand/10 bg-white"}`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-medium text-brand-strong">
                {e.student} <span className="text-ink/45">· Class {e.grade} · {e.mode}</span>
              </p>
              <p className="mt-0.5 text-xs text-ink/45">
                {e.parent} · Ref {e.reference} · {formatDate(e.receivedAt)}
              </p>
            </div>
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide ${
                e.status === "new" ? "bg-accent-strong text-white" : "bg-mist text-ink/50"
              }`}
            >
              {e.status === "new" ? "New" : "Read"}
            </span>
          </div>

          {e.message ? <p className="mt-3 text-sm leading-relaxed text-ink/70">{e.message}</p> : null}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <a href={`tel:${e.phone.replace(/\s/g, "")}`} className="btn btn-primary min-h-10 px-4 text-xs">
              Call {e.phone}
            </a>
            {e.email ? (
              <a href={`mailto:${e.email}`} className="btn btn-outline min-h-10 px-4 text-xs">
                {e.email}
              </a>
            ) : null}
            <button type="button" onClick={() => toggle(e)} className="btn btn-outline min-h-10 px-4 text-xs">
              Mark as {e.status === "new" ? "read" : "new"}
            </button>
            {confirming === e.id ? (
              <>
                <button type="button" onClick={() => remove(e.id)} className="btn btn-primary min-h-10 px-4 text-xs">
                  Confirm delete
                </button>
                <button type="button" onClick={() => setConfirming(null)} className="btn btn-outline min-h-10 px-4 text-xs">
                  Cancel
                </button>
              </>
            ) : (
              <button type="button" onClick={() => setConfirming(e.id)} className="btn btn-outline min-h-10 px-4 text-xs">
                Delete
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
