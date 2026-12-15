import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";

import { assets } from "@/assets/assets";
import { SITE, SOCIAL_PROFILES } from "@/content/site";

import "./globals.css";

// Variable fonts, so every weight the site uses comes from one file each. Their CSS variables go
// on <html>, the same element as the @theme tokens in globals.css (font-sans, font-mono) that
// read them; on <body> the tokens would resolve before the variables exist.
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

// Brand font (the font-brand token) for a few accents: the name wordmark, the hero's floating tech
// badges and the contact email. They only need these two weights.
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: "/",
    siteName: SITE.name,
    locale: SITE.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    creator: SITE.twitterHandle,
  },
};

// Structured data for search engines: the site, and the person it's about. `sameAs` links my
// profiles so Google can connect them to this site, and `@id`s let the three entries reference
// each other. See https://developers.google.com/search/docs/appearance/structured-data/profile-page
const PERSON_ID = `${SITE.url}/#person`;
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: "en-US",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE.url}/#profile`,
      url: SITE.url,
      name: SITE.title,
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE.name,
      url: SITE.url,
      jobTitle: SITE.jobTitle,
      email: `mailto:${SITE.email}`,
      image: new URL(assets.profile_img.src, SITE.url).href,
      sameAs: Object.values(SOCIAL_PROFILES),
      knowsAbout: SITE.knowsAbout,
    },
  ],
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored || 'dark';
    if (theme === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
      </head>
      <body
        className={`overflow-x-hidden bg-bg leading-8 text-fg antialiased transition-colors duration-300`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          // JSON-LD is data, not code. Escaping "<" keeps any value from closing the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
