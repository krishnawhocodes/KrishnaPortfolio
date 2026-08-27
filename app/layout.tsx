import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";

import { education, profile } from "@/lib/data/resume";
import { SITE_URL } from "@/lib/site";

import "./globals.css";

const display = Archivo({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

const DESCRIPTION =
  "Krishna Dixit — Lead Software Developer and Computer Science undergraduate building AI systems end to end. 90%+ OCR extraction accuracy, sub-200ms inference, +30% API response time. Open to SDE roles.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Krishna Dixit — Lead Software Developer",
    template: "%s · Krishna Dixit",
  },
  description: DESCRIPTION,
  applicationName: "kd-code",
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  keywords: [
    "Krishna Dixit",
    "software developer",
    "SDE",
    "software development engineer",
    "generative AI",
    "machine learning",
    "document AI",
    "OCR",
    "FastAPI",
    "Next.js",
    "MITS Gwalior",
    "portfolio",
  ],
  openGraph: {
    type: "profile",
    siteName: "Krishna Dixit",
    title: "Krishna Dixit — Lead Software Developer",
    description: DESCRIPTION,
    url: SITE_URL,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishna Dixit — Lead Software Developer",
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06090f" },
    { media: "(prefers-color-scheme: light)", color: "#e9ecf2" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/** Paint the stored theme before first paint so there is no flash. */
const THEME_INIT = `
try {
  var raw = localStorage.getItem('kd-code');
  var t = raw ? (JSON.parse(raw).state || {}).theme : null;
  document.documentElement.dataset.theme = t || 'gwalior-night';
} catch (e) {
  document.documentElement.dataset.theme = 'gwalior-night';
}`;

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: DESCRIPTION,
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gwalior",
    addressRegion: "Madhya Pradesh",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: education.institution,
  },
  knowsAbout: [
    "Machine Learning",
    "Generative AI",
    "Document AI",
    "Optical Character Recognition",
    "Time-series forecasting",
    "Backend engineering",
  ],
  sameAs: [profile.github, profile.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="gwalior-night"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
