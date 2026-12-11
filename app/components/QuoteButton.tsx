"use client";

import type { ProjectType } from "../lib/site";
import { useQuote } from "./quote/QuoteProvider";

type Props = {
  children?: React.ReactNode;
  className?: string;
  preset?: ProjectType | null;
  source?: string;
};

/** A button that opens the quote form. */
export default function QuoteButton({ children = "Get a quote", className = "btn btn-primary", preset = null, source }: Props) {
  const openQuote = useQuote();
  return (
    <button type="button" className={className} onClick={() => openQuote(preset, source ?? (typeof children === "string" ? children : "Get a quote"))}>
      {children}
    </button>
  );
}
