import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import QuoteButton from "../components/QuoteButton";
import CtaBand from "../components/CtaBand";
import { CONTACT, SERVICES } from "../lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Kitchen, washroom, basement, full-home and office renovations across Durham Region and the GTA.",
};

const details: Record<string, { lead: string; text: string }> = {
  washroom: {
    lead: "Step into a space designed for comfort, style and everyday ease.",
    text: "From sleek modern updates to complete washroom overhauls, we create rooms that elevate your daily routine. Thoughtful lighting, smart storage and quality finishes come together to make your washroom feel tailored to you.",
  },
  kitchen: {
    lead: "Step into a kitchen designed for comfort, style and everyday living.",
    text: "From sleek modern upgrades to complete kitchen transformations, we create spaces that elevate how you cook, gather and connect. Thoughtful layouts, smart storage and quality finishes make your kitchen feel tailored to you.",
  },
  basement: {
    lead: "Make the most of the space you already have.",
    text: "We transform underused basements into comfortable, functional living spaces, whether it's a family room, home office or entertainment area. Thoughtful layouts and quality finishes make it feel like a natural extension of your home.",
  },
  home: {
    lead: "Fresh, functional and uniquely yours.",
    text: "From modern upgrades to complete home makeovers, we design and build spaces that feel new. Every detail, from layout to finishes, is crafted to elevate how you live every day.",
  },
  office: {
    lead: "A workspace that reflects your brand.",
    text: "From reception areas to boardrooms, we deliver modern, functional environments that support productivity, make a strong impression on clients and keep operations running smoothly.",
  },
};

const order = ["kitchen", "washroom", "basement", "home", "office"];

export default function ServicesPage() {
  const list = order.map((slug) => SERVICES.find((s) => s.slug === slug)!).filter(Boolean);
  return (
    <main>
      <section className="bg-night text-white">
        <div className="container-x py-14 md:py-20">
          <p className="eyebrow-light">Our services</p>
          <h1 className="h-display mt-3 max-w-3xl">Renovations for every room, and every kind of space.</h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-100/90">
            Residential and commercial renovations across {CONTACT.area}, from design through construction and installation.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <QuoteButton source="Services hero" className="btn btn-primary h-14 px-8 text-lg">Get a quote</QuoteButton>
            <a href={CONTACT.phoneHref} className="btn btn-ghost-light h-14 px-7 text-lg">
              <Phone className="h-4 w-4" aria-hidden="true" /> {CONTACT.phone}
            </a>
          </div>
          <nav aria-label="Jump to a service" className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {list.map((s) => (
              <a key={s.slug} href={`#${s.slug}`} className="shrink-0 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">
                {s.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container-x flex flex-col gap-14 md:gap-20">
          {list.map((s, i) => (
            <article key={s.slug} id={s.slug} className="grid scroll-mt-24 items-center gap-6 md:grid-cols-2 md:gap-14">
              <Link href={s.href} className={`group block overflow-hidden rounded-3xl ${i % 2 ? "md:order-2" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt={s.name} loading={i ? "lazy" : "eager"} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
              </Link>
              <div>
                <p className="eyebrow">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="h-section mt-1">{s.name}</h2>
                <p className="mt-4 text-lg font-semibold text-ink">{details[s.slug].lead}</p>
                <p className="mt-2 text-lg leading-relaxed text-slate-600">{details[s.slug].text}</p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <QuoteButton preset={s.quoteType} source={`Services page ${s.name}`} className="btn btn-primary">Get a quote</QuoteButton>
                  <Link href={s.href} className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:gap-2 transition-all">
                    Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}

          <div className="rounded-3xl border-2 border-dashed border-slate-300 p-6 text-center sm:p-10">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Something else in mind?</h2>
            <p className="mx-auto mt-3 max-w-xl text-lg text-slate-600">
              Not every project fits a category. Tell us what you&apos;re planning and we&apos;ll let you know how we can help.
            </p>
            <QuoteButton preset="Something else" source="Services page something else" className="btn btn-primary mt-6">
              Tell us about your project
            </QuoteButton>
          </div>
        </div>
      </section>

      <CtaBand source="Services closing band" />
    </main>
  );
}
