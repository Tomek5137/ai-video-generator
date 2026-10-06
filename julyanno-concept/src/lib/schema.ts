import { site, fullAddress, mapsSearchUrl } from "@/content/site";

/** Données structurées schema.org — uniquement des informations fournies. */
export function localBusinessJsonLd() {
  const sameAs = Object.values(site.socials).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${site.url}/#salon`,
    name: site.name,
    alternateName: ["JULYANNO", "Julyanno Concept Tucquegnieux"],
    description:
      "Salon de coiffure homme et barbier à Tucquegnieux : coupes, barbe, rasage et transformations.",
    url: site.url,
    image: `${site.url}/og.png`,
    logo: `${site.url}/logo.svg`,
    priceRange: "15 € – 35 €",
    currenciesAccepted: "EUR",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    hasMap: mapsSearchUrl,
    areaServed: ["Tucquegnieux", "Meurthe-et-Moselle"],
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    openingHoursSpecification: site.hours
      .filter((h) => h.slot)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${h.schema}`,
        opens: h.slot!.open,
        closes: h.slot!.close,
      })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Prestations",
      itemListElement: site.services.map((s) => ({
        "@type": "Offer",
        price: s.price,
        priceCurrency: "EUR",
        itemOffered: {
          "@type": "Service",
          name: s.detail ? `${s.name} (${s.detail})` : s.name,
          serviceType: s.category === "barbe" ? "Barbier" : "Coiffure homme",
          ...(s.isoDuration ? { duration: s.isoDuration } : {}),
        },
      })),
    },
    ...(site.bookingUrl
      ? {
          potentialAction: {
            "@type": "ReserveAction",
            target: { "@type": "EntryPoint", urlTemplate: site.bookingUrl },
          },
        }
      : {}),
    keywords: `coiffeur Tucquegnieux, coiffeur homme Tucquegnieux, barbier Tucquegnieux, salon de coiffure Tucquegnieux, coupe homme Tucquegnieux, barbe Tucquegnieux, ${fullAddress}`,
  };
}

export const faq = [
  {
    q: "Où se trouve le salon JULYANNO Concept ?",
    a: `Au ${fullAddress}. Le bouton « Itinéraire » vous guide jusqu'à la porte.`,
  },
  {
    q: "Quels sont les horaires du salon ?",
    a: "Du mardi au jeudi de 10h à 19h, le vendredi de 12h à 21h et le samedi de 10h à 18h. Fermé le dimanche et le lundi.",
  },
  {
    q: "Combien coûte une coupe homme à Tucquegnieux chez JULYANNO ?",
    a: "La coupe +10 ans est à 20 €, la coupe -10 ans à 15 €, la coupe barbe à 25 €. Les transformations vont de 30 € à 35 €.",
  },
  {
    q: "Comment prendre rendez-vous ?",
    a: "En ligne sur Fresha, via le bouton « Prendre rendez-vous » : vous choisissez la prestation et le créneau qui vous conviennent.",
  },
  {
    q: "Proposez-vous la taille et le rasage de barbe ?",
    a: "Oui : taille de barbe (15 min, 15 €) et rasage crâne + barbe (30 min, 20 €), en plus de la coupe barbe et de la coupe barbe transformation.",
  },
];

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
