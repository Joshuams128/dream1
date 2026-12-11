"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ProjectType } from "../../lib/site";
import QuoteForm from "./QuoteForm";

type OpenQuote = (preset?: ProjectType | null, source?: string) => void;

const QuoteContext = createContext<OpenQuote>(() => {});

export function useQuote() {
  return useContext(QuoteContext);
}

export default function QuoteProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [preset, setPreset] = useState<ProjectType | null>(null);
  const [source, setSource] = useState("Website");
  // A new key each time the form opens, so it starts fresh.
  const [formKey, setFormKey] = useState(0);
  const [open, setOpen] = useState(false);

  const openQuote = useCallback<OpenQuote>((p = null, src = "Website") => {
    setPreset(p);
    setSource(typeof window !== "undefined" ? `${src} (${window.location.pathname})` : src);
    setFormKey((k) => k + 1);
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      if (typeof d.showModal === "function") d.showModal();
      else d.setAttribute("open", "");
      document.documentElement.classList.add("overflow-hidden");
    } else if (!open && d.open) {
      d.close();
    }
    if (!open) document.documentElement.classList.remove("overflow-hidden");
  }, [open]);

  return (
    <QuoteContext.Provider value={openQuote}>
      {children}
      <dialog
        ref={dialogRef}
        className="quote-dialog"
        aria-label="Get a quote"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // A tap on the dimmed backdrop closes the dialog.
          if (e.target === e.currentTarget) close();
        }}
      >
        {open && <QuoteForm key={formKey} preset={preset} source={source} onClose={close} inDialog />}
      </dialog>
    </QuoteContext.Provider>
  );
}
