"use client";

import { useRef, useState } from "react";

export function MediaUpload({ onUploaded }: { onUploaded: (uploaded: unknown[], rejected: { name: string; error: string }[]) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [errors, setErrors] = useState<{ name: string; error: string }[]>([]);

  async function send(files: File[]) {
    if (!files.length || busy) return;
    setBusy(true);
    setErrors([]);
    const body = new FormData();
    for (const file of files) body.append("files", file);
    try {
      const res = await fetch("/api/admin/media", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (data.uploaded) onUploaded(data.uploaded, data.rejected ?? []);
      setErrors(data.rejected ?? []);
      if (!res.ok && !data.rejected?.length) setErrors([{ name: files[0]?.name ?? "files", error: data.error ?? "Upload failed" }]);
    } catch {
      setErrors([{ name: "files", error: "Network error while uploading" }]);
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          send([...e.dataTransfer.files]);
        }}
        className={`rounded-sm border-2 border-dashed p-8 text-center transition-colors ${
          dragging ? "border-brand bg-mist" : "border-brand/20 bg-white"
        }`}
      >
        <p className="text-sm font-medium text-brand-strong">Drop photos, videos or PDFs here</p>
        <p className="mt-1 text-xs text-ink/50">JPG, PNG, WebP, AVIF, GIF, MP4, WebM, MOV, PDF · up to 200 MB each</p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="mt-4 inline-flex h-10 items-center rounded-full bg-accent-strong px-5 text-sm font-medium text-white transition-colors hover:bg-accent-deep disabled:opacity-60"
        >
          {busy ? "Uploading…" : "Choose files"}
        </button>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".jpg,.jpeg,.png,.webp,.avif,.gif,.mp4,.webm,.mov,.pdf"
          className="sr-only"
          onChange={(e) => send([...(e.target.files ?? [])])}
          aria-label="Upload media files"
        />
      </div>
      {errors.length ? (
        <ul role="alert" className="mt-3 space-y-1 text-sm text-accent-strong">
          {errors.map((e) => (
            <li key={e.name + e.error}>
              <span className="font-medium">{e.name}:</span> {e.error}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
