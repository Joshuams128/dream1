import { Phone } from "lucide-react";
import QuoteButton from "./QuoteButton";
import { CONTACT, type ProjectType } from "../lib/site";

type Props = {
  title?: string;
  text?: string;
  preset?: ProjectType | null;
  source?: string;
};

/** A dark call-to-action band with the quote and call buttons. */
export default function CtaBand({
  title = "Ready to start your renovation?",
  text = "Tell us a little about your project and Dream Build will get back to you with next steps.",
  preset = null,
  source = "Call to action band",
}: Props) {
  return (
    <section className="px-4 py-14 sm:px-6 md:py-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-night px-6 py-12 text-white sm:px-12 md:py-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_100%_0%,rgba(5,116,201,.55),transparent_60%)]" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(120,196,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(120,196,255,.6)_1px,transparent_1px)] [background-size:32px_32px]"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="h-section">{title}</h2>
            <p className="mt-3 text-lg text-brand-100/90">{text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <QuoteButton preset={preset} source={source} className="btn btn-primary">Get a quote</QuoteButton>
            <a href={CONTACT.phoneHref} className="btn btn-ghost-light">
              <Phone className="h-4 w-4" aria-hidden="true" /> {CONTACT.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
