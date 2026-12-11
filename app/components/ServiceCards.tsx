import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import QuoteButton from "./QuoteButton";
import { SERVICES } from "../lib/site";

/** Cards for every service, plus a "Something else" card that opens the quote form. */
export default function ServiceCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {SERVICES.map((s) => (
        <li key={s.slug} className="group card flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-20px_rgba(15,23,42,.35)]">
          <Link href={s.href} className="relative block aspect-[16/10] overflow-hidden bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.image} alt={s.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
          </Link>
          <div className="flex flex-1 flex-col gap-2 p-5">
            <h3 className="text-xl font-bold tracking-tight">
              <Link href={s.href} className="hover:text-brand-600">{s.name}</Link>
            </h3>
            <p className="text-[15px] leading-relaxed text-slate-600">{s.short}</p>
            <div className="mt-auto flex items-center gap-4 pt-3">
              <QuoteButton preset={s.quoteType} source={`${s.name} card`} className="btn btn-primary min-h-11 px-5 text-[15px]">
                Get a quote
              </QuoteButton>
              <Link href={s.href} className="inline-flex items-center gap-1 text-[15px] font-semibold text-brand-600 hover:gap-2 transition-all">
                Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </li>
      ))}
      <li className="flex flex-col justify-between gap-6 rounded-2xl bg-brand-600 p-6 text-white">
        <div>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15" aria-hidden="true">
            <Plus className="h-6 w-6" />
          </span>
          <h3 className="mt-5 text-xl font-bold tracking-tight">Something else in mind?</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-brand-50">
            Not every project fits a box. Tell us what you&apos;re planning and we&apos;ll let you know how we can help.
          </p>
        </div>
        <QuoteButton preset="Something else" source="Something else card" className="btn btn-white self-start">
          Tell us about it
        </QuoteButton>
      </li>
    </ul>
  );
}
