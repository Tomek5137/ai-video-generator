/**
 * JULYANNO Concept — source unique de vérité.
 *
 * Toutes les informations affichées sur le site viennent d'ici.
 * Les champs à `null` ne sont PAS affichés : on n'invente rien.
 * Renseignez-les dès que les informations officielles sont disponibles.
 */

export type Service = {
  name: string;
  detail?: string;
  duration: string;
  /** Durée ISO 8601 pour les données structurées */
  isoDuration: string;
  price: number;
  category: "coupe" | "barbe" | "transformation";
};

export type GalleryItem = {
  /** Chemin dans /public, ex: "/gallery/degrade-01.jpg" */
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const site = {
  name: "JULYANNO Concept",
  shortName: "JULYANNO",
  tagline: "Le style. La précision. Le détail.",
  /** URL publique du site — définie via NEXT_PUBLIC_SITE_URL au build. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),

  description:
    "Bienvenue chez JULYANNO CONCEPT. Un salon où style, précision et accueil se rencontrent. Coupe, barbe et soins réalisés avec passion pour vous offrir une expérience propre, moderne et personnalisée. Ici, chaque détail compte pour vous faire ressortir au meilleur de vous-même.",

  address: {
    street: "148 Rue Loris Batignani",
    postalCode: "54640",
    city: "Tucquegnieux",
    region: "Grand Est",
    country: "FR",
    countryName: "France",
  },

  /** Lien de réservation en ligne (Planity, etc.). `null` = aucun lien fourni. */
  bookingUrl: "https://www.fresha.com/fr/a/julyanno-concept-tucquegnieux-148-rue-loris-batignani-fxkpyfr7?pId=2874807" as string | null,
  /** Nom de la plateforme de réservation (affiché dans les textes) */
  bookingProvider: "Fresha" as string | null,

  /** Coordonnées — `null` tant que non fournies (aucune donnée inventée). */
  contact: {
    phone: null as string | null, // ex: "+33 3 00 00 00 00"
    email: null as string | null,
  },

  socials: {
    instagram: "https://www.instagram.com/julyanno_concept/" as string | null,
    facebook: null as string | null,
    tiktok: null as string | null,
  },

  /**
   * Horaires. Index JS : 0 = dimanche … 6 = samedi.
   * `null` = fermé.
   */
  hours: [
    { day: "Dimanche", schema: "Sunday", slot: null },
    { day: "Lundi", schema: "Monday", slot: null },
    { day: "Mardi", schema: "Tuesday", slot: { open: "10:00", close: "19:00" } },
    { day: "Mercredi", schema: "Wednesday", slot: { open: "10:00", close: "19:00" } },
    { day: "Jeudi", schema: "Thursday", slot: { open: "10:00", close: "19:00" } },
    { day: "Vendredi", schema: "Friday", slot: { open: "12:00", close: "21:00" } },
    { day: "Samedi", schema: "Saturday", slot: { open: "10:00", close: "18:00" } },
  ] as { day: string; schema: string; slot: { open: string; close: string } | null }[],

  services: [
    { name: "Coupe -10 ans", duration: "45 min", isoDuration: "PT45M", price: 15, category: "coupe" },
    { name: "Coupe +10 ans", duration: "45 min", isoDuration: "PT45M", price: 20, category: "coupe" },
    { name: "Coupe barbe", duration: "45 min", isoDuration: "PT45M", price: 25, category: "coupe" },
    { name: "Taille de barbe", duration: "15 min", isoDuration: "PT15M", price: 15, category: "barbe" },
    { name: "Rasage crâne + barbe", duration: "30 min", isoDuration: "PT30M", price: 20, category: "barbe" },
    { name: "Coupe transformation", detail: "Longueur aux épaules", duration: "45 min", isoDuration: "PT45M", price: 30, category: "transformation" },
    { name: "Coupe barbe transformation", duration: "1 h", isoDuration: "PT1H", price: 35, category: "transformation" },
  ] satisfies Service[],

  /**
   * Galerie : déposez vos photos dans /public/gallery puis listez-les ici.
   * Tant que la liste est vide, la galerie affiche des compositions
   * typographiques (aucune fausse photo).
   */
  gallery: [] as GalleryItem[],

  /** Vidéo d'ambiance du hero (optionnelle), ex: "/media/hero.mp4" */
  heroVideo: null as string | null,
} as const;

export const fullAddress = `${site.address.street}, ${site.address.postalCode} ${site.address.city}`;

const encodedAddress = encodeURIComponent(`JULYANNO Concept, ${fullAddress}, France`);
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;
export const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(`${fullAddress}, France`)}&z=16&output=embed`;
export const wazeUrl = `https://waze.com/ul?q=${encodeURIComponent(`${fullAddress}, France`)}&navigate=yes`;
export const appleMapsUrl = `https://maps.apple.com/?daddr=${encodeURIComponent(`${fullAddress}, France`)}`;

export const servicesBy = (c: Service["category"]) => site.services.filter((s) => s.category === c);
export const minPrice = Math.min(...site.services.map((s) => s.price));
export const maxPrice = Math.max(...site.services.map((s) => s.price));
