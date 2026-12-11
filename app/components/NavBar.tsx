"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import QuoteButton from "./QuoteButton";
import { CONTACT, SERVICES } from "../lib/site";

const links = [
  { href: "/portfolio", label: "Our work" },
  { href: "/contact-us", label: "Contact" },
];

export function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("overflow-hidden", open);
  }, [open]);

  const isActive = (href: string) => pathname === href;

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/90 backdrop-blur-md transition-shadow ${
        scrolled ? "border-slate-200 shadow-[0_4px_20px_-12px_rgba(15,23,42,.25)]" : "border-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4 md:h-20">
        <Logo />

        {/* Desktop menu */}
        <nav className="hidden items-center gap-8 text-[15px] font-medium text-slate-700 md:flex" aria-label="Main">
          <div className="group relative">
            <Link
              href="/services"
              className={`flex items-center gap-1 py-2 hover:text-brand-600 ${isActive("/services") ? "text-brand-600" : ""}`}
            >
              Services
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
            </Link>
            <div className="invisible absolute top-full left-1/2 z-50 w-72 -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="card overflow-hidden p-2 shadow-xl">
                {SERVICES.map((s) => (
                  <Link key={s.href} href={s.href} className="flex items-center gap-3 rounded-xl p-2 hover:bg-mist">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.image} alt="" className="h-11 w-11 rounded-lg object-cover" loading="lazy" />
                    <span className="text-sm font-semibold text-ink">{s.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`py-2 hover:text-brand-600 ${isActive(l.href) ? "text-brand-600" : ""}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a href={CONTACT.phoneHref} className="flex items-center gap-2 text-[15px] font-semibold text-ink hover:text-brand-600">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {CONTACT.phone}
          </a>
          <QuoteButton source="Header">Get a quote</QuoteButton>
        </div>

        {/* Phone: call icon and menu toggle */}
        <div className="flex items-center gap-1 md:hidden">
          <a href={CONTACT.phoneHref} aria-label={`Call ${CONTACT.phone}`} className="flex h-11 w-11 items-center justify-center rounded-full text-brand-600 hover:bg-brand-50">
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-slate-100"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Phone menu */}
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-white md:hidden">
          <nav className="container-x flex flex-col py-4" aria-label="Main">
            <p className="px-1 pt-2 pb-3 text-xs font-semibold tracking-[0.12em] text-slate-500 uppercase">Services</p>
            <div className="grid grid-cols-2 gap-3">
              {SERVICES.map((s) => (
                <Link key={s.href} href={s.href} className="overflow-hidden rounded-2xl border border-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt="" className="h-20 w-full object-cover" loading="lazy" />
                  <span className="block p-3 text-sm leading-snug font-semibold text-ink">{s.name}</span>
                </Link>
              ))}
              <Link href="/services" className="flex items-center justify-center rounded-2xl border border-dashed border-slate-300 p-3 text-sm font-semibold text-brand-600">
                All services
              </Link>
            </div>
            <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
              <Link href="/" className="block py-4 text-lg font-semibold text-ink">Home</Link>
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="block py-4 text-lg font-semibold text-ink">{l.label}</Link>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <QuoteButton source="Phone menu" className="btn btn-primary w-full">Get a quote</QuoteButton>
              <a href={CONTACT.phoneHref} className="btn btn-outline w-full">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {CONTACT.phone}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
