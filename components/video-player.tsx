"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

/**
 * Autoplays (muted) when the section enters the viewport and pauses when it
 * leaves. Users who prefer reduced motion get a poster with a click-to-play
 * lightbox instead.
 */
export function VideoPlayer({
  src,
  poster,
  caption,
}: {
  src: string;
  poster: string;
  caption: string;
}) {
  const reduceMotion = useReducedMotion();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  // Branch only after hydration: the server cannot know the motion preference.
  const prefersReduced = hydrated && reduceMotion === true;
  const figureRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mounted, setMounted] = useState(false); // has been in view at least once
  const [inView, setInView] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const playRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = figureRef.current;
    if (!el || prefersReduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setMounted(true);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReduced]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (inView) video.play().catch(() => {});
    else video.pause();
  }, [inView, mounted]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightbox && !dialog.open) dialog.showModal();
    if (!lightbox && dialog.open) dialog.close();
  }, [lightbox]);

  return (
    <figure ref={figureRef}>
      {prefersReduced ? (
        <button
          ref={playRef}
          type="button"
          onClick={() => setLightbox(true)}
          aria-label={`Play the campus film: ${caption}`}
          className="group relative block w-full overflow-hidden rounded-sm aspect-video bg-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2"
        >
          <Image src={poster} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-white/95 text-brand shadow-xl transition-transform duration-300 group-hover:scale-105">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-1">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </button>
      ) : (
        <div className="relative aspect-video overflow-hidden rounded-sm bg-brand-strong">
          {mounted ? (
            <motion.video
              ref={videoRef}
              src={src}
              poster={poster}
              controls
              muted
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            />
          ) : (
            <Image src={poster} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          )}
        </div>
      )}
      <figcaption className="mt-3 text-xs text-ink/50">
        {caption}
        {!prefersReduced ? " (plays muted; use the controls to unmute)" : ""}
      </figcaption>

      <dialog
        ref={dialogRef}
        aria-label={caption}
        onClose={() => {
          setLightbox(false);
          playRef.current?.focus({ preventScroll: true });
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="m-auto w-[min(64rem,94vw)] rounded-sm bg-black p-0 text-white backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {lightbox ? (
          <div>
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <p className="text-sm text-white/80">{caption}</p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close video"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <video src={src} poster={poster} controls playsInline className="aspect-video w-full" />
          </div>
        ) : null}
      </dialog>
    </figure>
  );
}
