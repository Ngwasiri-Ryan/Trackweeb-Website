import { brand, brandSiteHost } from "@/lib/brand";

/** Public site URL — set VITE_SITE_URL in production. */
export function siteUrl() {
  const configured = brand.siteUrl.replace(/\/$/, "");
  if (configured && configured !== "https://trackweeb.com") return configured;
  if (typeof window !== "undefined" && window.location.origin) {
    return window.location.origin;
  }
  return configured;
}

export const SITE = {
  name: brand.name,
  legalName: brand.legalName,
  tagline: brand.tagline,
  description: brand.description,
  locale: "en_GB",
  language: "en",
  twitter: brand.twitterHandle,
  email: brand.supportEmail,
  phone: brand.supportPhone.replace(/\D/g, "").replace(/^1/, "+1-"),
  phoneDisplay: brand.supportPhone,
  foundingDate: "2009",
  address: {
    street: "14 Harbour Gate",
    city: "Rotterdam",
    region: "South Holland",
    postalCode: "3011",
    country: "NL",
    countryName: "Netherlands",
  },
  geo: {
    latitude: 51.9225,
    longitude: 4.4792,
  },
  sameAs: [
    `https://www.linkedin.com/company/${brand.name.toLowerCase()}`,
    `https://twitter.com/${brand.twitterHandle.replace("@", "")}`,
  ],
  defaultOgImage:
    "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/a449305d-be1f-4cdd-be2e-89e06951ff88",
  ogImageAlt: `${brand.name} logistics trucks at a distribution warehouse`,
  brandKeywords: [
    "freight forwarding",
    "parcel tracking",
    "shipment tracking",
    "logistics company",
    "road freight",
    "air freight",
    "ocean freight",
    "international shipping",
    "supply chain",
    "live tracking",
    "ETA tracking",
    "customs brokerage",
    "bonded warehousing",
    brand.name,
  ],
} as const;

export const ROUTES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/track", changefreq: "daily", priority: "0.95" },
  { path: "/services", changefreq: "monthly", priority: "0.9" },
  { path: "/about", changefreq: "monthly", priority: "0.85" },
  { path: "/contact", changefreq: "monthly", priority: "0.85" },
] as const;

export function absoluteUrl(path: string) {
  const base = siteUrl();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

export { brandSiteHost };
