import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bodoni-moda/index.css";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";
import { site, fullAddress } from "@/content/site";
import { localBusinessJsonLd, faqJsonLd } from "@/lib/schema";

const title = "JULYANNO Concept — Coiffeur homme & barbier à Tucquegnieux";
const description =
  "Salon de coiffure homme et barbier à Tucquegnieux (54640). Coupes, dégradés, taille de barbe, rasage et transformations. Du mardi au samedi, au 148 Rue Loris Batignani.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s — JULYANNO Concept" },
  description,
  applicationName: site.name,
  keywords: [
    "coiffeur Tucquegnieux",
    "coiffeur homme Tucquegnieux",
    "barbier Tucquegnieux",
    "salon de coiffure Tucquegnieux",
    "coupe homme Tucquegnieux",
    "barbe Tucquegnieux",
    "JULYANNO Concept",
    "coiffeur 54640",
    "barbier Meurthe-et-Moselle",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: site.name,
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "JULYANNO Concept — Le style. La précision. Le détail." }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
  formatDetection: { telephone: false, address: false },
  other: {
    "geo.region": "FR-54",
    "geo.placename": "Tucquegnieux",
    "business:contact_data:street_address": site.address.street,
    "business:contact_data:locality": site.address.city,
    "business:contact_data:postal_code": site.address.postalCode,
    "business:contact_data:country_name": site.address.countryName,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a09",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Posé avant le premier rendu : évite tout flash (intro déjà vue, états initiaux d'animation)
const bootScript = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem('jc-intro'))d.classList.add('intro-seen')}catch(e){}if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-motion');setTimeout(function(){if(!window.__motionReady)d.classList.remove('js-motion')},4000)}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-theme="ink" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <style>{`.intro-seen .preloader{display:none!important}`}</style>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }} />
      </head>
      <body className="grain">
        <a href="#salon" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-bone focus:px-5 focus:py-3 focus:text-ink">
          Aller au contenu
        </a>
        {children}
        <noscript>
          <p style={{ padding: 16, textAlign: "center" }}>{fullAddress}</p>
        </noscript>
      </body>
    </html>
  );
}
