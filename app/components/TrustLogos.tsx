import { CLIENTS } from "../lib/site";

/** The row of client logos. */
export default function TrustLogos({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={`grid grid-cols-2 gap-3 ${compact ? "" : "sm:grid-cols-4 sm:gap-4"}`}>
      {CLIENTS.map((c) => (
        <li key={c.name} className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.logo} alt={c.name} className="h-14 w-full object-contain" loading="lazy" />
          <span className="text-xs font-semibold text-slate-600">{c.name}</span>
        </li>
      ))}
    </ul>
  );
}
