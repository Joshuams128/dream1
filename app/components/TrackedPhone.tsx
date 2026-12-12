"use client";

import { useEffect, useState } from "react";
import { MAIN_PHONE, prettyPhone, trackedNumber } from "../lib/leadgen";

/**
 * A phone link that shows the tracking number matching how the visitor found
 * the site. The page is built with the main number, so search engines and
 * visitors without JavaScript always see 416-738-8654.
 */
export default function TrackedPhone({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode; // link text; defaults to the number itself
}) {
  const [phone, setPhone] = useState(MAIN_PHONE);
  useEffect(() => {
    trackedNumber().then((n) => n && setPhone(n));
  }, []);
  return (
    <a href={`tel:${phone}`} className={className}>
      {children ?? prettyPhone(phone)}
    </a>
  );
}
