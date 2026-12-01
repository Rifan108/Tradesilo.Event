import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-700.css";
import "@fontsource/cormorant-garamond/latin-600-italic.css";
import "@fontsource/manrope/latin-300.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import "@fontsource/great-vibes/latin-400.css";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808",
};

const metadataSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(metadataSiteUrl),
  title:
    "TRADESILO EVENT PLANNERS | Luxury Event Planning, Decoration, SFX & Live Food Counters",
  description:
    "We Create Moments, You Cherish Forever. Luxury wedding decoration, bespoke stage production, special effects (Cold Pyro, Low Fog, Foam Party, Laser Light), photography, and live food counters across Karnataka & Kerala.",
  keywords: [
    "Tradesilo Event Planners",
    "luxury wedding planners Karnataka Kerala",
    "event decoration",
    "haldi decoration",
    "cold pyro low fog sfx",
    "live food counters wedding",
    "stage decoration",
    "wedding photography drone shoot",
  ],
  openGraph: {
    title: "TRADESILO EVENT PLANNERS — We Create Moments, You Cherish Forever",
    description:
      "Bespoke wedding decor, cinematic SFX & entertainment, complete event production, and live culinary counters across Karnataka & Kerala.",
    type: "website",
    locale: "en_IN",
    siteName: "TRADESILO EVENT PLANNERS",
    images: [
      {
        url: "/images/references/poster-decoration.jpg",
        width: 817,
        height: 1024,
        alt: "TRADESILO Event Planners — Luxury Event Experiences",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TRADESILO EVENT PLANNERS",
    description:
      "We Create Moments, You Cherish Forever. Event decoration, SFX, live food counters & complete production in Karnataka & Kerala.",
  },
  icons: {
    icon: "/images/brand/tradesilo-logo.png",
    apple: "/images/brand/tradesilo-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-midnight text-ivory antialiased selection:bg-gold selection:text-midnight">
        {children}
      </body>
    </html>
  );
}
