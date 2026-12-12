// Connects the site to the AcerSites lead gen app.
// Until NEXT_PUBLIC_LEADGEN_URL is set, nothing changes: the site shows the
// usual phone number and the contact form sends through Formspree as before.

export const LEADGEN_URL = (process.env.NEXT_PUBLIC_LEADGEN_URL ?? "").replace(/\/$/, "");
export const LEADGEN_CLIENT = "dream-build-group";
export const MAIN_PHONE = "+14167388654";
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mkgdlkvz";

export interface Touch {
  source: string;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  referrer?: string | null;
  landing_page?: string | null;
  at?: number;
}

const SOCIAL = /(facebook|instagram|fb\.|t\.co|twitter|x\.com|tiktok|linkedin|pinterest|youtube|reddit)/i;
const SEARCH = /(google\.|bing\.|duckduckgo\.|yahoo\.|ecosia\.|brave\.)/i;
const KEY = "acersites_touch";

/** Same rules as the lead gen app's lib/attribution.ts. */
function detect(): Touch {
  const q = new URLSearchParams(window.location.search);
  const us = q.get("utm_source");
  const um = q.get("utm_medium");
  const t: Touch = {
    source: "website",
    utm_source: us,
    utm_medium: um,
    utm_campaign: q.get("utm_campaign"),
    referrer: document.referrer || null,
    landing_page: window.location.pathname,
  };
  let ref = "";
  try {
    ref = document.referrer ? new URL(document.referrer).hostname : "";
  } catch {}
  if (ref === window.location.hostname) ref = "";
  if (us && /^(gbp|gmb|google_business|googlemaps)$/i.test(us)) t.source = "gbp";
  else if (q.get("gclid") || (um && /^(cpc|ppc|paid|paidsearch|paid_social)$/i.test(um))) t.source = "paid";
  else if (us && SOCIAL.test(us)) t.source = "social";
  else if (us && /^(print|flyer|sign|truck|qr)$/i.test(us)) t.source = "print";
  else if (us) t.source = "website";
  else if (ref && SOCIAL.test(ref)) t.source = "social";
  else if (ref && SEARCH.test(ref)) t.source = "website";
  else if (ref) t.source = "social";
  return t;
}

/** How this visitor first arrived, kept for 90 days. A new campaign link replaces it. */
export function getTouch(): Touch {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as Touch | null;
    const explicit = new URLSearchParams(window.location.search).has("utm_source");
    const touch = saved && !explicit && saved.at && Date.now() - saved.at < 90 * 864e5 ? saved : { ...detect(), at: Date.now() };
    localStorage.setItem(KEY, JSON.stringify(touch));
    return touch;
  } catch {
    return detect();
  }
}

let numbersPromise: Promise<Record<string, string>> | null = null;

/** The tracking number for this visitor, or null to keep the main number. */
export async function trackedNumber(): Promise<string | null> {
  if (!LEADGEN_URL) return null;
  numbersPromise ??= fetch(`${LEADGEN_URL}/api/public/numbers?client=${LEADGEN_CLIENT}`)
    .then((r) => (r.ok ? r.json() : {}))
    .catch(() => ({}));
  const numbers = await numbersPromise;
  return numbers[getTouch().source] ?? numbers.website ?? null;
}

export function prettyPhone(e164: string): string {
  const d = e164.replace(/\D/g, "").replace(/^1/, "");
  return d.length === 10 ? `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}` : e164;
}
