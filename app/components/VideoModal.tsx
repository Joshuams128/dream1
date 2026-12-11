"use client";

import React, { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster?: string;
};

export default function VideoModal({ src, poster }: Props) {
  const [open, setOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* thumbnail / preview (click to open modal) */}
      <div
        className="group relative w-full overflow-hidden rounded-3xl bg-black flex items-center justify-center cursor-pointer shadow-[0_30px_60px_-30px_rgba(15,23,42,.6)]"
        onClick={() => setOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(true); } }}
        aria-label="Play the project video"
      >
        <video
          src={src}
          poster={poster}
          className="w-full aspect-[4/5] sm:aspect-video md:aspect-[4/5] lg:aspect-[5/6] object-cover"
          playsInline
          autoPlay
          muted
          loop
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-brand-600 shadow-lg transition group-hover:scale-105">
            <svg xmlns="http://www.w3.org/2000/svg" className="ml-1 h-7 w-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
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
            ref={modalRef}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute right-2 top-2 z-10 rounded bg-white/10 px-3 py-1 text-sm text-white hover:bg-white/20"
            >
              Close
            </button>

            <video
              src={src}
              className="w-full h-auto max-h-[90vh] bg-black rounded"
              controls
              autoPlay
            />
          </div>
        </div>
      )}
    </>
  );
}
