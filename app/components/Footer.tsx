import Link from "next/link";
import { Facebook, Instagram, Mail, Phone } from "lucide-react";
import Logo from "./Logo";
import QuoteButton from "./QuoteButton";
import { CONTACT, SERVICES } from "../lib/site";

export default function Footer() {
  return (
    <footer className="bg-night text-slate-300">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div className="flex flex-col gap-5">
          <Logo light />
          <p className="max-w-sm text-[15px] leading-relaxed">
            Residential and commercial renovations across {CONTACT.area}, built around your vision for over 15 years.
          </p>
          <div>
            <QuoteButton source="Footer" className="btn btn-primary">Get a quote</QuoteButton>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Services</p>
          <ul className="mt-4 space-y-3 text-[15px]">
            {SERVICES.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="hover:text-white">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Get in touch</p>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li>
              <a href={CONTACT.phoneHref} className="flex items-center gap-2 hover:text-white">
                <Phone className="h-4 w-4" aria-hidden="true" /> {CONTACT.phone}
              </a>
            </li>
            <li>
              <a href={CONTACT.emailHref} className="flex items-center gap-2 break-all hover:text-white">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {CONTACT.email}
              </a>
            </li>
            <li><Link href="/portfolio" className="hover:text-white">Our work</Link></li>
            <li><Link href="/contact-us" className="hover:text-white">Contact</Link></li>
          </ul>
          <div className="mt-5 flex gap-3">
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <Instagram className="h-5 w-5" />
            </a>
            <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-x py-6 text-sm text-slate-400">
          © {new Date().getFullYear()} Build With Dream. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
