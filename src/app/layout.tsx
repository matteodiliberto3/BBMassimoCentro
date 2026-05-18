import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";
import { RouteThemeTransition } from "@/components/route-theme-transition";
import { siteConfig } from "@/config/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: `${siteConfig.name} · Palermo`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} · Palermo`,
    description: siteConfig.description,
    locale: "it_IT",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BedAndBreakfast",
    name: siteConfig.name,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.region,
      addressCountry: siteConfig.country,
      streetAddress: siteConfig.address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.coordinates.lat,
      longitude: siteConfig.coordinates.lng,
    },
    sameAs: [siteConfig.instagram],
  };

  return (
    <html lang="it" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${playfair.variable} min-h-dvh bg-[#FAFAFA] font-sans text-[#1A1A1A] antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#contenuto-principale"
          className="fixed left-4 top-4 z-[100] -translate-y-20 rounded-full bg-[#1A1A1A] px-5 py-3 text-sm font-semibold text-[#FAFAFA] opacity-0 transition focus:translate-y-0 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#8B9A84] focus:ring-offset-2 focus:ring-offset-[#FAFAFA]"
        >
          Vai al contenuto
        </a>
        <RouteThemeTransition>{children}</RouteThemeTransition>
      </body>
    </html>
  );
}
