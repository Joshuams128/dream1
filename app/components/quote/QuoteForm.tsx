"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CONTACT, FORMSPREE_ENDPOINT, PROJECT_TYPES, type ProjectType } from "../../lib/site";

const TIMELINES = [
  "As soon as possible",
  "In 1 to 3 months",
  "In 3 to 6 months",
  "Just planning",
] as const;

type Props = {
  /** Project type to start with. When set, the form opens on step 2. */
  preset?: ProjectType | null;
  /** Where the request came from, sent along so Dream Build knows which button was used. */
  source?: string;
  /** Called when the person closes the form (dialog only). */
  onClose?: () => void;
  /** Shown inside the dialog: adds a close button. */
  inDialog?: boolean;
};

type Status = "idle" | "sending" | "sent" | "error";

export default function QuoteForm({ preset = null, source = "Website", onClose, inDialog }: Props) {
  const uid = useId();
  const [step, setStep] = useState(preset ? 2 : 1);
  const [type, setType] = useState<ProjectType | "">(preset ?? "");
  const [other, setOther] = useState("");
  const [timeline, setTimeline] = useState("");
  const [area, setArea] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setType(preset ?? "");
    setStep(preset ? 2 : 1);
  }, [preset]);

  // Move focus to the new heading when the step changes, but not when the form first appears on a page.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current && !inDialog) {
      firstRender.current = false;
      return;
    }
    firstRender.current = false;
    headingRef.current?.focus({ preventScroll: !inDialog });
  }, [step, status, inDialog]);

  function next() {
    setError("");
    if (step === 1) {
      if (!type) return setError("Pick the kind of project to continue.");
      if (type === "Something else" && !other.trim()) return setError("Tell us a little about the project.");
    }
    setStep((s) => Math.min(3, s + 1));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (step < 3) return next();
    setError("");
    if (!name.trim()) return setError("Add your name so we know who to ask for.");
    if (!phone.trim() && !email.trim()) return setError("Add a phone number or an email so we can reach you.");
    if (email.trim() && !/^\S+@\S+\.\S+$/.test(email.trim())) return setError("That email doesn't look right.");

    setStatus("sending");
    const service = type === "Something else" ? `Something else: ${other.trim()}` : type;
    // Only the live site sends quotes. Preview and local builds act as if sent, so tests never reach the inbox.
    const live = /(^|\.)buildwithdream\.com$/.test(window.location.hostname);
    if (!live) {
      console.info("Quote form: preview build, request not sent", { service, name: name.trim() });
      setStatus("sent");
      return;
    }
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          _subject: `Quote request: ${type || "Project"} from ${name.trim()}`,
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          service,
          timeline,
          area: area.trim(),
          details: details.trim(),
          source,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const progress = status === "sent" ? 100 : (step / 3) * 100;

  if (status === "sent") {
    return (
      <div className="flex flex-col gap-4 p-6 sm:p-8" role="status">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold tracking-tight text-ink outline-none">
          Thanks, {name.trim().split(" ")[0]}. Your request is in.
        </h2>
        <p className="text-slate-600">
          Dream Build will get back to you soon. If it&apos;s urgent, you can call{" "}
          <a href={CONTACT.phoneHref} className="font-semibold text-brand-600 underline-offset-4 hover:underline">{CONTACT.phone}</a>.
        </p>
        {inDialog && (
          <button type="button" onClick={onClose} className="btn btn-primary mt-2 self-start">
            Done
          </button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5 p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-semibold text-brand-600">Step {step} of 3</span>
        {inDialog && (
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-2xl leading-none text-slate-600 hover:bg-slate-200">
            &times;
          </button>
        )}
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
        <div className="h-full rounded-full bg-brand-600 transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      {step === 1 && (
        <fieldset className="flex flex-col gap-4">
          <legend className="contents">
            <h2 ref={headingRef} tabIndex={-1} className="mb-1 text-2xl font-bold tracking-tight text-ink outline-none">What are you planning?</h2>
          </legend>
          <div className="grid grid-cols-2 gap-3">
            {PROJECT_TYPES.map((t) => (
              <label key={t} className="relative">
                <input type="radio" name={`${uid}-type`} value={t} checked={type === t} onChange={() => setType(t)} className="peer absolute inset-0 opacity-0" />
                <span className="flex min-h-14 cursor-pointer items-center rounded-xl border-[1.5px] border-slate-300 px-4 font-semibold text-ink transition peer-checked:border-brand-600 peer-checked:bg-brand-50 peer-checked:text-brand-700 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-300">
                  {t}
                </span>
              </label>
            ))}
          </div>
          {type === "Something else" && (
            <label className="field">
              What&apos;s the project?
              <textarea rows={3} value={other} onChange={(e) => setOther(e.target.value)} placeholder="For example new flooring, a laundry room or a repair" />
            </label>
          )}
        </fieldset>
      )}

      {step === 2 && (
        <fieldset className="flex flex-col gap-4">
          <legend className="contents">
            <h2 ref={headingRef} tabIndex={-1} className="mb-1 text-2xl font-bold tracking-tight text-ink outline-none">When would you like to start?</h2>
          </legend>
          {type && (
            <p className="-mt-2 text-sm text-slate-600">
              Project: <b className="text-ink">{type === "Something else" ? other || "Something else" : type}</b>{" "}
              <button type="button" className="font-semibold text-brand-600 underline-offset-4 hover:underline" onClick={() => setStep(1)}>Change</button>
            </p>
          )}
          <div className="grid grid-cols-2 gap-3">
            {TIMELINES.map((t) => (
              <label key={t} className="relative">
                <input type="radio" name={`${uid}-when`} value={t} checked={timeline === t} onChange={() => setTimeline(t)} className="peer absolute inset-0 opacity-0" />
                <span className="flex min-h-14 cursor-pointer items-center rounded-xl border-[1.5px] border-slate-300 px-4 font-semibold text-ink transition peer-checked:border-brand-600 peer-checked:bg-brand-50 peer-checked:text-brand-700 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-300">
                  {t}
                </span>
              </label>
            ))}
          </div>
          <label className="field">
            Where is the project?
            <input value={area} onChange={(e) => setArea(e.target.value)} autoComplete="postal-code" placeholder="For example Oshawa or L1H" />
          </label>
        </fieldset>
      )}

      {step === 3 && (
        <fieldset className="flex flex-col gap-4">
          <legend className="contents">
            <h2 ref={headingRef} tabIndex={-1} className="mb-1 text-2xl font-bold tracking-tight text-ink outline-none">How can we reach you?</h2>
          </legend>
          <label className="field">
            Name
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="field">
              Phone
              <input type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
            </label>
            <label className="field">
              Email
              <input type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </label>
          </div>
          <label className="field">
            Anything else we should know?
            <textarea rows={3} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Size of the space, ideas, budget or photos you can send later" />
          </label>
        </fieldset>
      )}

      {(error || status === "error") && (
        <p className="text-sm font-medium text-red-700" role="alert">
          {error || (
            <>
              Your request didn&apos;t go through. Please try again, or call{" "}
              <a href={CONTACT.phoneHref} className="underline">{CONTACT.phone}</a>.
            </>
          )}
        </p>
      )}

      <div className="flex gap-3">
        {step > 1 && (
          <button type="button" onClick={() => { setError(""); setStep((s) => s - 1); }} className="btn btn-outline flex-1">
            Back
          </button>
        )}
        <button type="submit" disabled={status === "sending"} className="btn btn-primary flex-[2]">
          {step < 3 ? "Next" : status === "sending" ? "Sending..." : "Send my request"}
        </button>
      </div>
    </form>
  );
}
