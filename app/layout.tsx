// app/layout.tsx
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { NavBar } from "./components/NavBar";
import Footer from "./components/Footer";
import MobileQuoteBar from "./components/MobileQuoteBar";
import QuoteProvider from "./components/quote/QuoteProvider";
import SpeedInsightsClient from "./components/SpeedInsightsClient";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: {
    default: "Dream Build Group | Renovations in Durham Region and the GTA",
    template: "%s | Dream Build Group",
  },
  description:
    "Kitchen, washroom, basement, full-home and office renovations across Durham Region and the GTA. Get a quote from Dream Build Group.",
  openGraph: {
    title: "Dream Build Group | Renovations built around your vision",
    description: "Kitchen, washroom, basement, full-home and office renovations across Durham Region and the GTA.",
    images: ["/web/house1.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans">
        <QuoteProvider>
          <NavBar />
          {children}
          <Footer />
          <MobileQuoteBar />
        </QuoteProvider>
        <SpeedInsightsClient />
        <Analytics />
      </body>
    </html>
  );
}
