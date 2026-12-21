"use client";

import { useMemo, useState } from "react";
import type { MediaEntry } from "@/lib/content/media";
import { MediaUpload } from "./media-upload";
import { MediaCard } from "./media-card";

const KINDS = ["All types", "Images", "Videos", "Documents"] as const;

export function MediaManager({ initial }: { initial: MediaEntry[] }) {
  const [items, setItems] = useState(initial);
  const [category, setCategory] = useState("All");
  const [kind, setKind] = useState<(typeof KINDS)[number]>("All types");

  const categories = useMemo(() => ["All", ...[...new Set(items.map((i) => i.category))].sort()], [items]);

  const shown = items.filter((i) => {
    const byCategory = category === "All" || i.category === category;
    const byKind =
      kind === "All types" ||
      (kind === "Images" && i.mime.startsWith("image/")) ||
      (kind === "Videos" && i.mime.startsWith("video/")) ||
      (kind === "Documents" && !i.mime.startsWith("image/") && !i.mime.startsWith("video/"));
    return byCategory && byKind;
  });

  return (
    <div>
      <MediaUpload
        onUploaded={(uploaded, rejected) => {
          setItems((list) => [...(uploaded as MediaEntry[]), ...list]);
          if (rejected.length) {
            // errors are shown by the uploader itself; nothing else to do here
          }
        }}
      />

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-1" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`h-9 rounded-full px-4 text-sm transition-colors ${
                category === c ? "bg-brand text-white" : "border border-brand/15 text-brand hover:bg-mist"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="ml-auto text-xs text-ink/50">
          Type
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value as (typeof KINDS)[number])}
            className="ml-2 h-9 rounded-sm border border-brand/15 bg-white px-2 text-sm text-ink focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/40"
          >
            {KINDS.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
      </div>

      {shown.length ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((entry) => (
            <MediaCard
              key={entry.id}
              entry={entry}
              onChanged={(updated) => setItems((list) => list.map((i) => (i.id === updated.id ? updated : i)))}
              onDeleted={(id) => setItems((list) => list.filter((i) => i.id !== id))}
            />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-sm border border-dashed border-brand/20 p-8 text-center text-sm text-ink/50">
          Nothing here yet. Upload a file above, or clear the filters.
        </p>
      )}
    </div>
  );
}
