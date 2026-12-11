import Link from "next/link";

/** The Dream Build Group mark with the name beside it. */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Dream Build Group, home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={light ? "/web/logo-mark-white.png" : "/web/logo-mark.png"}
        alt=""
        width={32}
        height={40}
        className="h-10 w-8 object-contain"
      />
      <span className={`leading-none ${light ? "text-white" : "text-brand-600"}`}>
        <b className="block text-[15px] font-bold tracking-[0.14em]">DREAM BUILD</b>
        <small className="mt-1 block text-[9.5px] font-semibold tracking-[0.32em] opacity-85">GROUP</small>
      </span>
    </Link>
  );
}
