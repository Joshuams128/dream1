import type { Metadata } from "next";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import QuoteForm from "../components/quote/QuoteForm";
import TrustLogos from "../components/TrustLogos";
import { CONTACT } from "../lib/site";

export const metadata: Metadata = {
  title: "Contact and quotes",
  description: "Get a quote from Dream Build Group, or call 416-738-8654. Renovations across Durham Region and the GTA.",
};

export default function ContactPage() {
  return (
    <main className="bg-mist">
      <section className="bg-night text-white">
        <div className="container-x pt-12 pb-28 md:pt-16 md:pb-36">
          <p className="eyebrow-light">Contact and quotes</p>
          <h1 className="h-display mt-3 max-w-2xl">Let&apos;s talk about your project.</h1>
          <p className="mt-5 max-w-xl text-lg text-brand-100/90">
            Answer three quick questions and Dream Build will reach out to help bring your ideas to life. Prefer to talk? Give us a call.
          </p>
        </div>
      </section>

      <section className="container-x -mt-20 grid gap-6 pb-16 md:-mt-28 md:grid-cols-[1.25fr_1fr] md:gap-8 md:pb-24">
        <div className="card overflow-hidden shadow-[0_30px_60px_-30px_rgba(15,23,42,.45)]">
          <QuoteForm source="Contact page" />
        </div>

        <aside className="flex flex-col gap-6">
          <div className="card p-6 sm:p-8">
            <h2 className="text-xl font-bold tracking-tight">Reach us directly</h2>
            <ul className="mt-5 flex flex-col gap-4">
              <li>
                <a href={CONTACT.phoneHref} className="group flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white" aria-hidden="true">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold tracking-wide text-slate-500 uppercase">Phone</span>
                    <span className="text-lg font-semibold group-hover:text-brand-600">{CONTACT.phone}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={CONTACT.emailHref} className="group flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600" aria-hidden="true">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold tracking-wide text-slate-500 uppercase">Email</span>
                    <span className="block font-semibold break-all group-hover:text-brand-600">{CONTACT.email}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600" aria-hidden="true">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold tracking-wide text-slate-500 uppercase">Service area</span>
                  <span className="font-semibold">{CONTACT.area}</span>
                </span>
              </li>
            </ul>
            <div className="mt-6 flex gap-3 border-t border-slate-200 pt-6">
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-outline min-h-11 flex-1 px-4 text-[15px]">
                <Instagram className="h-4 w-4" aria-hidden="true" /> Instagram
              </a>
              <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-outline min-h-11 flex-1 px-4 text-[15px]">
                <Facebook className="h-4 w-4" aria-hidden="true" /> Facebook
              </a>
            </div>
          </div>

          <div className="card p-6 sm:p-8">
            <h2 className="text-xl font-bold tracking-tight">Who we&apos;ve worked with</h2>
            <p className="mt-2 text-[15px] text-slate-600">
              Homeowners and organizations across the GTA trust us with reliable renovations and consistent craftsmanship.
            </p>
            <div className="mt-5">
              <TrustLogos compact />
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
