"use client";

import { Phone } from "lucide-react";
import QuoteButton from "./QuoteButton";
import { CONTACT } from "../lib/site";

/** Always-visible call and quote buttons along the bottom of phone screens. */
export default function MobileQuoteBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <div className="flex gap-3">
        <a href={CONTACT.phoneHref} className="btn btn-outline flex-1 px-4" aria-label={`Call ${CONTACT.phone}`}>
          <Phone className="h-4 w-4" aria-hidden="true" /> Call
        </a>
        <QuoteButton source="Phone bottom bar" className="btn btn-primary flex-[2]">Get a quote</QuoteButton>
      </div>
    </div>
  );
}
