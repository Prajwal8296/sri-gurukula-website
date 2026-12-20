"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { GalleryPhoto } from "@/lib/gallery";

export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const lastIndex = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  const openAt = (i: number) => {
    lastIndex.current = i;
    setIndex(i);
  };

  const move = (delta: number) => {
    setIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length));
  };

  const current = index === null ? null : photos[index];

  return (
    <>
      <ul className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>li]:mb-4">
        {photos.map((photo, i) => (
          <li key={photo.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => openAt(i)}
              ref={(el) => {
                buttonsRef.current[i] = el;
              }}
              aria-label={`Open photo: ${photo.alt}`}
              className="group relative block w-full overflow-hidden rounded-sm focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={800}
                height={533}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                priority={i < 4}
              />
              <span className="absolute inset-0 bg-brand-strong/0 transition-colors group-hover:bg-brand-strong/10" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => {
          setIndex(null);
          if (lastIndex.current !== null) buttonsRef.current[lastIndex.current]?.focus();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        aria-label={current ? current.alt : "Photo viewer"}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            move(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            move(-1);
          }
        }}
        className="m-auto w-[min(72rem,94vw)] rounded-sm bg-black p-0 text-white backdrop:bg-black/85"
      >
        {current ? (
          <div>
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <p className="text-xs text-white/70">
                {(index ?? 0) + 1} / {photos.length} · {current.category}
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close photo"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:bg-white/10 transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="relative aspect-[3/2]">
              <Image src={current.src} alt={current.alt} fill sizes="90vw" className="object-contain" />
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous photo"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 px-4 text-sm hover:bg-white/10 transition-colors"
              >
                <span aria-hidden="true">←</span> Previous
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next photo"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 px-4 text-sm hover:bg-white/10 transition-colors"
              >
                Next <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
