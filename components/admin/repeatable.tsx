"use client";

import type { ReactNode } from "react";

export function Repeatable<T>({
  label,
  items,
  onChange,
  makeItem,
  renderItem,
}: {
  label: string;
  items: T[];
  onChange: (next: T[]) => void;
  makeItem: () => T;
  renderItem: (item: T, update: (patch: Partial<T>) => void) => ReactNode;
}) {
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <fieldset className="rounded-sm border border-brand/10 p-4">
      <legend className="px-1 text-[11px] font-medium uppercase tracking-wider text-ink/50">{label}</legend>
      <ol className="space-y-4">
        {items.map((item, i) => (
          <li key={i} className="rounded-sm border border-brand/10 bg-mist/50 p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-ink/40">#{i + 1}</span>
              <div className="flex gap-1.5">
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${label} item ${i + 1} up`} className="h-8 w-8 rounded-sm border border-brand/15 text-xs text-brand disabled:opacity-30 hover:bg-white">
                  ↑
                </button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label={`Move ${label} item ${i + 1} down`} className="h-8 w-8 rounded-sm border border-brand/15 text-xs text-brand disabled:opacity-30 hover:bg-white">
                  ↓
                </button>
                <button type="button" onClick={() => onChange(items.filter((_, k) => k !== i))} aria-label={`Remove ${label} item ${i + 1}`} className="h-8 rounded-sm border border-brand/15 px-2.5 text-xs text-ink/50 hover:border-accent-strong/40 hover:text-accent-strong">
                  Remove
                </button>
              </div>
            </div>
            {renderItem(item, (patch) => onChange(items.map((it, k) => (k === i ? { ...it, ...patch } : it))))}
          </li>
        ))}
      </ol>
      <button type="button" onClick={() => onChange([...items, makeItem()])} className="mt-3 inline-flex h-9 items-center rounded-full border border-brand/15 px-4 text-xs text-brand hover:bg-mist">
        + Add {label.toLowerCase()}
      </button>
    </fieldset>
  );
}
