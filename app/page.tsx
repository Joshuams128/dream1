// app/page.tsx
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import VideoModal from "./components/VideoModal";
import QuoteButton from "./components/QuoteButton";
import ServiceCards from "./components/ServiceCards";
import TrustLogos from "./components/TrustLogos";
import CtaBand from "./components/CtaBand";
import { CONTACT, PROCESS } from "./lib/site";

const featured = [
  { src: "/web/kitchen-1.jpg", label: "Kitchen", href: "/portfolio?category=Kitchen" },
  { src: "/web/bathroom-1.jpg", label: "Washroom", href: "/portfolio?category=Washroom" },
  { src: "/web/basement-5.jpg", label: "Basement", href: "/portfolio?category=Basements" },
  { src: "/web/living-5.jpg", label: "Full home", href: "/portfolio?category=Home%20Transformations" },
  { src: "/web/kitchen-4.jpg", label: "Kitchen", href: "/portfolio?category=Kitchen" },
  { src: "/web/bathroom-6.jpg", label: "Washroom", href: "/portfolio?category=Washroom" },
];

export default function Home() {
  return (
    <main className="flex flex-col">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-night text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/web/house1.jpg"
          alt="An open kitchen and living room renovated by Dream Build Group"
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/70 to-night/20 md:bg-gradient-to-r md:from-night/95 md:via-night/65 md:to-night/10" aria-hidden="true" />
        <div className="container-x flex min-h-[calc(100svh-4rem-76px)] flex-col justify-end pt-24 pb-10 md:min-h-[640px] md:justify-center md:py-24 lg:min-h-[720px]">
          <div className="max-w-2xl">
            <p className="eyebrow-light">Renovations in {CONTACT.area}</p>
            <h1 className="h-display mt-3">Renovations, built around your vision.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-100/90 md:text-xl">
              Kitchens, washrooms, basements, full homes and offices. We work with you from design through construction and installation.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <QuoteButton source="Home hero" className="btn btn-primary h-14 px-8 text-lg">Get a quote</QuoteButton>
              <Link href="/portfolio" className="btn btn-ghost-light h-14 px-8 text-lg">See our work</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-brand-100/90">
              {["15 years of experience", "Homes and businesses", "Design to installation"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-brand-300" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-mist py-16 md:py-24" id="services">
        <div className="container-x">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow">What we build</p>
              <h2 className="h-section mt-2">What are you renovating?</h2>
              <p className="mt-3 text-lg text-slate-600">Pick a project to get a quote, or learn more about how we work.</p>
            </div>
            <Link href="/services" className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:gap-2 transition-all">
              All services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10">
            <ServiceCards />
          </div>
        </div>
      </section>

      {/* ABOUT + VIDEO */}
      <section className="py-16 md:py-24">
        <div className="container-x grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="eyebrow">Experience you can trust, built over 15 years</p>
            <h2 className="h-section mt-2">More than repairs. A transformation.</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              We specialize in residential and commercial renovations that balance precision, reliability and thoughtful design. We approach every project as a transformation that changes how you live, work and experience your space.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["New washrooms, designed and built", "Kitchen renovations and remodels", "Full-home renovations", "Interior and exterior upgrades"].map((t) => (
                <li key={t} className="flex items-start gap-3 text-[15px] font-medium text-ink">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600" aria-hidden="true">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <QuoteButton source="Home about" className="btn btn-primary">Start your project</QuoteButton>
              <a href={CONTACT.phoneHref} className="btn btn-outline">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {CONTACT.phone}
              </a>
            </div>
          </div>
          <div>
            <VideoModal src="/assets/basement-video.mov" />
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-night py-16 text-white md:py-24">
        <div className="container-x">
          <div className="max-w-xl">
            <p className="eyebrow-light">How it works</p>
            <h2 className="h-section mt-2">From first call to final finish.</h2>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {PROCESS.map((p, i) => (
              <li key={p.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-sm font-bold">{i + 1}</span>
                <h3 className="mt-5 text-xl font-bold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{p.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <QuoteButton source="Home how it works" className="btn btn-primary">Take the first step</QuoteButton>
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow">Recent projects</p>
              <h2 className="h-section mt-2">See the work for yourself.</h2>
            </div>
            <Link href="/portfolio" className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:gap-2 transition-all">
              View the full portfolio <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {featured.map((f, i) => (
              <li key={f.src} className={i === 0 ? "col-span-2 md:row-span-2" : i === 5 ? "hidden md:block" : ""}>
                <Link href={f.href} className="group relative block h-full overflow-hidden rounded-2xl bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.src} alt={`${f.label} renovation`} loading="lazy" className={`w-full object-cover transition duration-500 group-hover:scale-[1.03] ${i === 0 ? "aspect-[4/3] md:aspect-auto md:h-full" : "aspect-square"}`} />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">{f.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHO TRUSTS US */}
      <section className="bg-mist py-16 md:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Who trusts us</p>
            <h2 className="h-section mt-2">Who we&apos;ve worked with</h2>
            <p className="mt-3 text-lg text-slate-600">
              We&apos;re proud to support homeowners and organizations across the GTA with reliable renovations and consistent craftsmanship.
            </p>
          </div>
          <div className="mt-10">
            <TrustLogos />
          </div>
        </div>
      </section>

      <CtaBand source="Home closing band" />
    </main>
  );
}
