"use client";

import React, { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster?: string;
};

/**
 * Inline preview video that opens a larger player on click.
 *
 * The preview only loads and plays while it is actually on screen
 * (IntersectionObserver). A copy hidden with display:none (for example the
 * mobile-only or desktop-only placement) never intersects, so it never
 * downloads or decodes the video. This keeps the first page load light.
 */
export default function VideoModal({ src, poster }: Props) {
  const [open, setOpen] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLVideoElement | null>(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Load the preview only when it scrolls into view, and pause it when it
  // leaves the screen.
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          setShouldLoad(true);
          previewRef.current?.play().catch(() => {});
        } else {
          previewRef.current?.pause();
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Only one video plays at a time: pause the preview while the large
  // player is open, resume it afterwards if it is still on screen.
  useEffect(() => {
    const v = previewRef.current;
    if (!v || !shouldLoad) return;
    if (open) {
      v.pause();
    } else if (visibleRef.current) {
      v.play().catch(() => {});
    }
  }, [open, shouldLoad]);

  return (
    <>
      {/* thumbnail / preview (click to open modal) */}
      <div
        ref={wrapperRef}
        className="relative w-full max-w-xl mx-auto md:max-w-none overflow-hidden rounded-lg shadow-lg bg-black flex items-center justify-center cursor-pointer"
        onClick={() => setOpen(true)}
        role="button"
        aria-label="Open video in large view"
      >
        <video
          ref={previewRef}
          src={shouldLoad ? src : undefined}
          poster={poster}
          className="w-full h-56 md:h-64 lg:h-130 object-cover rounded-lg"
          playsInline
          muted
          loop
          preload={shouldLoad ? "auto" : "none"}
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-14 w-14 text-white/90"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>

      {/* modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4"
          onClick={() => setOpen(false)}
          aria-modal="true"
          role="dialog"
        >
          <div
            className="relative mx-auto w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute right-2 top-2 z-10 rounded bg-white/10 px-3 py-1 text-sm text-white hover:bg-white/20"
            >
              Close
            </button>

            <video
              src={src}
              poster={poster}
              className="w-full h-auto max-h-[90vh] bg-black rounded"
              controls
              autoPlay
              playsInline
            />
          </div>
        </div>
      )}
    </>
  );
}
