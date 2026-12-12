"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import TrackedPhone from "../components/TrackedPhone";
import { FORMSPREE_ENDPOINT, getTouch, LEADGEN_CLIENT, LEADGEN_URL } from "../lib/leadgen";

// The form's option values, as the lead gen dashboard names the services.
const SERVICE_NAMES: Record<string, string> = {
  bathrooms: "Bathroom renovation",
  kitchens: "Kitchen renovation",
  office: "Office renovation",
  home: "Whole home transformation",
  basement: "Basement renovation",
  else: "Other",
};

type Status = "idle" | "submitting" | "succeeded" | "failed";

export default function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  // Sends the enquiry to the lead gen app, which saves it and emails it to
  // info@buildwithdream.com through Resend. If that fails, or the app isn't
  // switched on yet, it goes through Formspree exactly as before.
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const fields = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;

    if (LEADGEN_URL) {
      try {
        const res = await fetch(`${LEADGEN_URL}/api/forms/${LEADGEN_CLIENT}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: fields.name,
            email: fields.email,
            phone: fields.phone,
            service: SERVICE_NAMES[fields.service] ?? fields.service,
            message: fields.details,
            company_website: fields.company_website,
            form_started_at: startedAt.current,
            page: window.location.pathname,
            ...getTouch(),
          }),
        });
        if (res.ok) return setStatus("succeeded");
      } catch {
        // fall through to Formspree
      }
    }

    try {
      if (fields.company_website) return setStatus("succeeded"); // spam bot filled the hidden field
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ name: fields.name, email: fields.email, phone: fields.phone, service: fields.service, details: fields.details }),
      });
      setStatus(res.ok ? "succeeded" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "succeeded") {
    return (
      <main className="bg-white">
        <section className="mx-auto max-w-6xl px-4 py-12">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-slate-900 md:text-4xl mb-4">
              Thank You!
            </h1>
            <p className="text-lg text-slate-600 mb-8">
              Your message has been sent successfully. We'll get back to you soon!
            </p>
            <Link
              href="/"
              className="inline-block rounded-lg bg-[#0574C9] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#045e9f]"
            >
              Return Home
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="bg-white">
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">
          {/* FORM SECTION - LEFT SIDE */}
          <div className="flex flex-col space-y-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm lg:p-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#0574C9]">
                Send Us A Message
              </p>
              <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
                Renovations, built around your vision
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Tell us about your project, and the Build With Dream Group will reach out to help bring your ideas to life.
              </p>
            </div>

            <form className="grid gap-4 md:grid-cols-2 flex-1" onSubmit={handleSubmit}>
              {/* Hidden from people; spam bots fill it in. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="company_website">Leave this empty</label>
                <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-slate-700" htmlFor="name">
                  Name*
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-[#0574C9] focus:outline-none"
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-slate-700" htmlFor="email">
                  Email*
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-[#0574C9] focus:outline-none"
                  placeholder="name@email.com"
                  required
                />
              </div>

              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-slate-700" htmlFor="phone">
                  Your Phone Number*
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-[#0574C9] focus:outline-none"
                  placeholder="000-000-0000"
                  required
                />
              </div>

              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-slate-700" htmlFor="service">
                  Service of Interest
                </label>
                <select
                  id="service"
                  name="service"
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-[#0574C9] focus:outline-none"
                  defaultValue="bathrooms"
                >
                  <option value="bathrooms">Washroom Transformation</option>
                  <option value="kitchens">Kitchen Transformation</option>
                  <option value="office"> Office Renovations</option>
                  <option value="home">Home Improvement Services</option>
                  <option value="basement">Basement Renovations</option>
                   <option value="else">Something Else</option>


                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700" htmlFor="details">
                  Tell us a little more about your project*
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={5}
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-[#0574C9] focus:outline-none"
                  placeholder="Describe your project, timeline, and address."
                  required
                ></textarea>
              </div>

              <div className="md:col-span-2">
                {status === "failed" && (
                  <p className="mb-3 text-sm text-red-600">
                    Sorry, your message didn&apos;t send. Please call us or email info@buildwithdream.com.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full rounded-lg bg-[#0574C9] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#045e9f] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>

          {/* WHO TRUSTS US SECTION - RIGHT SIDE */}
          <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
            {/* CONTACT US */}
            <div className="text-center border-b border-slate-200 pb-6">
              <h2 className="text-2xl font-bold text-slate-900">
                Contact Us
              </h2>
              <div className="mt-4 space-y-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Phone</p>
                  <TrackedPhone className="text-lg font-medium text-[#0574C9] hover:underline" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</p>
                  <a
                    href="mailto:info@buildwithdream.com"
                    className="text-sm font-medium text-[#0574C9] hover:underline break-all"
                  >
                    info@buildwithdream.com
                  </a>
                </div>
              </div>
            </div>

            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Who Trusts Us
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                Who We've Worked With
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                We're proud to support homeowners and organizations across the GTA with reliable renovations and consistent craftsmanship.
              </p>
            </div>

            {/* LOGO GRID */}
            <div className="grid grid-cols-2 gap-4">
              {/* Brand 1 */}
              <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-4 text-center">
                <div className="relative h-16 w-full">
                  <Image
                    src="/eastfm_logo.png"
                    alt="EastFM"
                    fill
                    className="object-contain"
                    sizes="150px"
                    loading="lazy"
                  />
                </div>
                <p className="mt-2 text-xs font-semibold text-slate-900">EastFM</p>
              </div>

              {/* Brand 2 */}
              <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-4 text-center">
                <div className="relative h-16 w-full">
                  <Image
                    src="/niro-law-scale.png"
                    alt="Niro Law"
                    fill
                    className="object-contain"
                    sizes="150px"
                    loading="lazy"
                  />
                </div>
                <p className="mt-2 text-xs font-semibold text-slate-900">
                  Niro Law
                </p>
              </div>

              {/* Brand 3 */}
              <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-4 text-center">
                <div className="relative h-16 w-full">
                  <Image
                    src="/Vishnu-Mandir-Logo.png"
                    alt="Vishnu Mandir"
                    fill
                    className="object-contain"
                    sizes="150px"
                    loading="lazy"
                  />
                </div>
                <p className="mt-2 text-xs font-semibold text-slate-900">
                  Vishnu Mandir
                </p>
              </div>

              {/* Brand 4 */}
              <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-4 text-center">
                <div className="relative h-16 w-full">
                  <Image
                    src="/insurance-logo-small.png"
                    alt="Desjardins Insurance"
                    fill
                    className="object-contain"
                    sizes="150px"
                    loading="lazy"
                  />
                </div>
                <p className="mt-2 text-xs font-semibold text-slate-900">
                  Desjardins Insurance
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-6 flex justify-center border-t border-slate-200 pt-6">
              <TrackedPhone className="inline-block rounded-lg bg-[#0574C9] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#045e9f]">
                Call Now
              </TrackedPhone>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
