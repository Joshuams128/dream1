"use client";

import { useEffect, useMemo, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import QuoteButton from "../components/QuoteButton";
import CtaBand from "../components/CtaBand";
import type { ProjectType } from "../lib/site";

const categories = ["All", "Washroom", "Kitchen", "Home Transformations", "Basements"] as const;
type Category = (typeof categories)[number];

const labels: Record<Category, string> = {
  All: "All",
  Washroom: "Washrooms",
  Kitchen: "Kitchens",
  "Home Transformations": "Full homes",
  Basements: "Basements",
};

const quoteFor: Record<Exclude<Category, "All">, ProjectType> = {
  Washroom: "Washroom",
  Kitchen: "Kitchen",
  "Home Transformations": "Full home",
  Basements: "Basement",
};

type Project = { title: string; category: Exclude<Category, "All">; image: string };

const groups: [Exclude<Category, "All">, string, string][] = [
  ["Washroom", "bathroom", "Washroom"],
  ["Kitchen", "kitchen", "Kitchen"],
  ["Home Transformations", "living", "Full home"],
  ["Basements", "basement", "Basement"],
];

const projects: Project[] = groups.flatMap(([category, file, title]) =>
  [1, 2, 3, 4, 5, 6].map((n) => ({ title: `${title} ${n}`, category, image: `/web/${file}-${n}.jpg` }))
);

function isValidCategory(value: string | null): value is Category {
  return !!value && (categories as readonly string[]).includes(value);
}

function PortfolioContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlCategory = searchParams.get("category");
  const initialCategory: Category = isValidCategory(urlCategory) ? urlCategory : "All";
  const [active, setActive] = useState<Category>(initialCategory);
  const [viewing, setViewing] = useState<number | null>(null);

  useEffect(() => setActive(initialCategory), [initialCategory]);

  const shown = useMemo(() => (active === "All" ? projects : projects.filter((p) => p.category === active)), [active]);

  const choose = (c: Category) => {
    setActive(c);
    router.replace(c === "All" ? "/portfolio" : `/portfolio?category=${encodeURIComponent(c)}`, { scroll: false });
  };

  useEffect(() => {
    if (viewing === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setViewing(null);
      if (e.key === "ArrowRight") setViewing((v) => (v === null ? v : (v + 1) % shown.length));
      if (e.key === "ArrowLeft") setViewing((v) => (v === null ? v : (v - 1 + shown.length) % shown.length));
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("overflow-hidden");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("overflow-hidden");
    };
  }, [viewing, shown.length]);

  const current = viewing === null ? null : shown[viewing];

  return (
    <main>
      <section className="bg-night text-white">
        <div className="container-x py-14 md:py-20">
          <p className="eyebrow-light">Our work</p>
          <h1 className="h-display mt-3 max-w-3xl">Real homes, renovated by Dream Build.</h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-100/90">
            Explore some of our recent renovations and home upgrades. Tap any photo to see it larger.
          </p>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="container-x">
          <div className="sticky top-16 z-20 -mx-5 bg-white/95 px-5 py-3 backdrop-blur md:top-20 md:mx-0 md:px-0">
            <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter by project type">
              {categories.map((c) => {
                const on = c === active;
                return (
                  <button
                    key={c}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => choose(c)}
                    className={`shrink-0 rounded-full border-[1.5px] px-4 py-2 text-sm font-semibold transition ${
                      on ? "border-brand-600 bg-brand-600 text-white" : "border-slate-300 bg-white text-ink hover:border-slate-400"
                    }`}
                  >
                    {labels[c]}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {shown.map((p, i) => (
              <li key={p.image}>
                <button type="button" onClick={() => setViewing(i)} className="group relative block w-full overflow-hidden rounded-2xl bg-slate-100 text-left">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={`${labels[p.category]} renovation`} loading={i < 6 ? "eager" : "lazy"} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-ink backdrop-blur">
                    {labels[p.category]}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col items-center gap-3 text-center">
            <p className="text-lg font-semibold">Like what you see?</p>
            <QuoteButton
              preset={active === "All" ? null : quoteFor[active]}
              source={`Portfolio ${labels[active]}`}
              className="btn btn-primary"
            >
              Get a quote for your project
            </QuoteButton>
          </div>
        </div>
      </section>

      <CtaBand source="Portfolio closing band" />

      {current && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/95" role="dialog" aria-modal="true" aria-label="Photo viewer">
          <div className="flex items-center justify-between p-3 text-white">
            <span className="px-2 text-sm font-semibold">
              {labels[current.category]} · {viewing! + 1} of {shown.length}
            </span>
            <button type="button" onClick={() => setViewing(null)} aria-label="Close" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2" onClick={() => setViewing(null)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.image} alt={`${labels[current.category]} renovation`} className="max-h-full max-w-full rounded-lg object-contain" onClick={(e) => e.stopPropagation()} />
            <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); setViewing((viewing! - 1 + shown.length) % shown.length); }} className="absolute left-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25">
              <ChevronLeft className="h-7 w-7" />
            </button>
            <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); setViewing((viewing! + 1) % shown.length); }} className="absolute right-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25">
              <ChevronRight className="h-7 w-7" />
            </button>
          </div>
          <div className="flex justify-center p-4 pb-[calc(16px+env(safe-area-inset-bottom))]">
            <QuoteButton preset={quoteFor[current.category]} source="Portfolio photo viewer" className="btn btn-primary">
              Get a quote like this
            </QuoteButton>
          </div>
        </div>
      )}
    </main>
  );
}

export default function PortfolioPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <PortfolioContent />
    </Suspense>
  );
}
