"use client";

import { useState } from "react";
import Image from "next/image";
import type { MediaEntry } from "@/lib/content/media";

const CATEGORIES = ["Campus", "Sports", "Arts", "Academics", "Events"];

export function MediaCard({
  entry,
  onChanged,
  onDeleted,
}: {
  entry: MediaEntry;
  onChanged: (entry: MediaEntry) => void;
  onDeleted: (id: string) => void;
}) {
  const [caption, setCaption] = useState(entry.caption);
  const [alt, setAlt] = useState(entry.alt);
  const [category, setCategory] = useState(entry.category);
  const [confirming, setConfirming] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const url = `/uploads/${entry.file}`;
  const isImage = entry.mime.startsWith("image/");
  const dirty = caption !== entry.caption || alt !== entry.alt || category !== entry.category;

  async function save() {
    setStatus("Saving…");
    const res = await fetch(`/api/admin/media/${entry.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ caption, alt, category }),
    });
    if (res.ok) {
      const { media } = await res.json();
      onChanged(media);
      setStatus("Saved");
      setTimeout(() => setStatus(null), 2000);
    } else {
      setStatus("Could not save");
    }
  }

  async function remove() {
    setStatus("Deleting…");
    const res = await fetch(`/api/admin/media/${entry.id}`, { method: "DELETE" });
    if (res.ok) onDeleted(entry.id);
    else setStatus("Could not delete");
    setConfirming(false);
  }

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(new URL(url, window.location.origin).toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus("Copy failed; select the URL manually");
    }
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-sm border border-brand/10 bg-white">
      <div className="relative aspect-[4/3] bg-mist">
        {isImage ? (
          <Image src={url} alt={alt || entry.originalName} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-brand/60">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {entry.mime.startsWith("video/") ? (
                <path d="M4 6a2 2 0 0 1 2-2h8l6 6v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm2 8 4 3 4-3" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
              ) : (
                <path d="M6 3h8l4 4v14H6V3Zm8 0v5h4" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
              )}
            </svg>
            <span className="text-xs uppercase tracking-wider">{entry.mime.split("/")[1]}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <p className="min-w-0 truncate text-xs text-ink/50" title={entry.originalName}>
            {entry.originalName}
          </p>
          <span className="shrink-0 text-[11px] text-ink/40">{(entry.size / 1048576).toFixed(1)} MB</span>
        </div>

        <label className="block text-[11px] font-medium uppercase tracking-wider text-ink/50">
          Caption
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="mt-1 w-full rounded-sm border border-brand/15 px-3 py-2 text-sm normal-case tracking-normal text-ink focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/40"
          />
        </label>
        <label className="block text-[11px] font-medium uppercase tracking-wider text-ink/50">
          Alt text
          <input
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            className="mt-1 w-full rounded-sm border border-brand/15 px-3 py-2 text-sm normal-case tracking-normal text-ink focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/40"
          />
        </label>
        <label className="block text-[11px] font-medium uppercase tracking-wider text-ink/50">
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 w-full rounded-sm border border-brand/15 bg-white px-3 py-2 text-sm normal-case tracking-normal text-ink focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/40"
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={save}
            disabled={!dirty}
            className="inline-flex h-9 items-center rounded-full bg-brand px-4 text-xs font-medium text-white transition-colors hover:bg-brand-strong disabled:opacity-40"
          >
            Save
          </button>
          <button type="button" onClick={copyUrl} className="inline-flex h-9 items-center rounded-full border border-brand/15 px-4 text-xs text-brand transition-colors hover:bg-mist">
            {copied ? "Copied ✓" : "Copy URL"}
          </button>
          {confirming ? (
            <>
              <button type="button" onClick={remove} className="inline-flex h-9 items-center rounded-full bg-accent-strong px-4 text-xs font-medium text-white">
                Confirm delete
              </button>
              <button type="button" onClick={() => setConfirming(false)} className="inline-flex h-9 items-center rounded-full border border-brand/15 px-4 text-xs text-brand">
                Cancel
              </button>
            </>
          ) : (
            <button type="button" onClick={() => setConfirming(true)} className="inline-flex h-9 items-center rounded-full border border-brand/15 px-4 text-xs text-ink/60 transition-colors hover:border-accent-strong/40 hover:text-accent-strong">
              Delete
            </button>
          )}
          {status ? (
            <span role="status" className="text-xs text-ink/50">
              {status}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
