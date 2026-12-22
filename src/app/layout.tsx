import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Manrope, Sora } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

import { portfolio } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Preloader } from "@/components/layout/Preloader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CursorGlow } from "@/components/ui/CursorGlow";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: portfolio.seo.title,
    template: `%s · ${portfolio.name}`,
  },
  description: portfolio.seo.description,
  keywords: portfolio.seo.keywords,
  authors: [{ name: portfolio.name, url: portfolio.github }],
  creator: portfolio.name,
  publisher: portfolio.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: `${portfolio.name} — Portfolio`,
    title: portfolio.seo.title,
    description: portfolio.seo.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: portfolio.seo.ogAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolio.seo.title,
    description: portfolio.seo.description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#05060b" },
    { media: "(prefers-color-scheme: light)", color: "#E9E8F8" },
  ],
};

/** Applies the saved theme before first paint (defaults to dark). */
const themeInitScript = `(function(){try{var k="pradheep-theme";var s=localStorage.getItem(k);var t=s==="light"||s==="dark"?s:"dark";document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.dataset.theme="dark";}})();`;

/** Structured data describing the person behind the portfolio (verified facts only). */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolio.name,
  url: SITE_URL,
  jobTitle: "Software Engineer. AI Builder.",
  description: portfolio.seo.description,
  email: `mailto:${portfolio.email}`,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: portfolio.education.institution,
  },
  address: {
    "@type": "PostalAddress",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  sameAs: [portfolio.github, portfolio.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sora.variable} ${manrope.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>

        <div className="site-backdrop" aria-hidden="true" />

        <SmoothScroll>
          <Preloader />
          <CursorGlow />
          <div className="noise-overlay" aria-hidden="true" />
          <Navbar />
          <main id="main" className="relative">
            {children}
          </main>
          <Footer />
        </SmoothScroll>

        <script
          type="application/ld+json"
          // Static, developer-authored object — the only way to emit JSON-LD in the App Router.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
