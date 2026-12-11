import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Phone } from "lucide-react";
import QuoteButton from "./QuoteButton";
import CtaBand from "./CtaBand";
import { CONTACT, PROCESS, SERVICES, type ProjectType } from "../lib/site";

type Props = {
  slug: string;
  /** Short word for the space, used in headings: kitchen, washroom, home. */
  subject: string;
  eyebrow: string;
  title: string;
  intro: string[];
  heroImage: string;
  heroAlt: string;
  highlights: string[];
  gallery: { src: string; alt: string }[];
  quoteType: ProjectType;
  portfolioHref?: string;
  extra?: { title: string; text: string; image?: string; imageAlt?: string };
};

/** The shared layout for each service page. */
export default function ServicePage({
  slug,
  subject,
  eyebrow,
  title,
  intro,
  heroImage,
  heroAlt,
  highlights,
  gallery,
  quoteType,
  portfolioHref,
  extra,
}: Props) {
  const service = SERVICES.find((s) => s.slug === slug);
  const others = SERVICES.filter((s) => s.slug !== slug);

  return (
    <main>
      {/* HERO */}
      <section className="bg-mist">
        <div className="container-x grid items-center gap-8 pt-6 pb-12 md:grid-cols-[1.05fr_1fr] md:gap-14 md:py-20">
          <div className="order-2 md:order-1">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-slate-500">
              <Link href="/services" className="hover:text-brand-600">Services</Link>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
              <span className="text-slate-700">{service?.name}</span>
            </nav>
            <p className="eyebrow mt-5">{eyebrow}</p>
            <h1 className="mt-2 text-[2.1rem] leading-[1.08] font-bold tracking-[-0.02em] sm:text-5xl">{title}</h1>
            {intro.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 text-lg leading-relaxed text-slate-600">{p}</p>
            ))}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <QuoteButton preset={quoteType} source={`${service?.name} hero`} className="btn btn-primary h-14 px-8 text-lg">
                Get a {quoteType === "Full home" ? "full-home" : quoteType.toLowerCase()} quote
              </QuoteButton>
              <a href={CONTACT.phoneHref} className="btn btn-outline h-14 px-7 text-lg">
                <Phone className="h-4 w-4" aria-hidden="true" /> {CONTACT.phone}
              </a>
            </div>
          </div>
          <div className="order-1 md:order-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={heroImage} alt={heroAlt} fetchPriority="high" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-[0_30px_60px_-30px_rgba(15,23,42,.5)] md:aspect-[4/5]" />
          </div>
        </div>
      </section>

      {/* WHAT WE HANDLE */}
      <section className="py-14 md:py-20">
        <div className="container-x">
          <p className="eyebrow">What we take care of</p>
          <h2 className="h-section mt-2">Every part of your {subject}, handled.</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {highlights.map((h) => (
              <li key={h} className="card flex items-center gap-4 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600" aria-hidden="true">
                  <Check className="h-5 w-5" />
                </span>
                <span className="text-lg font-semibold">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GALLERY */}
      {gallery.length > 0 && (
        <section className="pb-14 md:pb-20">
          <div className="container-x">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Recent work</h2>
              {portfolioHref && (
                <Link href={portfolioHref} className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-600 hover:gap-2 transition-all">
                  More photos <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {gallery.map((g) => (
                <li key={g.src} className="overflow-hidden rounded-2xl bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.src} alt={g.alt} loading="lazy" className="aspect-square w-full object-cover transition duration-500 hover:scale-[1.03]" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* EXTRA */}
      {extra && (
        <section className="bg-mist py-14 md:py-20">
          <div className={`container-x grid items-center gap-8 ${extra.image ? "md:grid-cols-2 md:gap-14" : ""}`}>
            {extra.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={extra.image} alt={extra.imageAlt ?? ""} loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover" />
            )}
            <div className="max-w-2xl">
              <h2 className="h-section">{extra.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">{extra.text}</p>
              <QuoteButton preset={quoteType} source={`${service?.name} details`} className="btn btn-primary mt-7">
                Get a quote
              </QuoteButton>
            </div>
          </div>
        </section>
      )}

      {/* PROCESS */}
      <section className="py-14 md:py-20">
        <div className="container-x">
          <p className="eyebrow">How it works</p>
          <h2 className="h-section mt-2">Three simple steps.</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {PROCESS.map((p, i) => (
              <li key={p.title} className="card p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title={`Let's talk about your ${subject} project.`}
        preset={quoteType}
        source={`${service?.name} closing band`}
      />

      {/* OTHER SERVICES */}
      <section className="pb-16 md:pb-24">
        <div className="container-x">
          <h2 className="text-xl font-bold tracking-tight">Other services</h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={s.href} className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
                  <span className="flex items-center justify-between gap-2 p-3 text-sm font-semibold group-hover:text-brand-600 sm:text-[15px]">
                    {s.name} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
