/**
 * Client-safe brand config — values come from Vite env (baked in at build time).
 * Change VITE_* vars per client deploy; no code edits required.
 */
function env(key: string, fallback: string): string {
  const value = import.meta.env[key];
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

const name = env("VITE_APP_NAME", "Trackweeb");

export const brand = {
  name,
  legalName: env("VITE_APP_LEGAL_NAME", `${name} Logistics B.V.`),
  tagline: env(
    "VITE_APP_TAGLINE",
    "Global freight, parcel delivery and live shipment tracking",
  ),
  description: env(
    "VITE_APP_DESCRIPTION",
    `${name} moves road, air and ocean freight across 42 countries with live shipment tracking, honest ETAs, bonded warehousing, customs brokerage and 24/7 support.`,
  ),
  siteUrl: env("VITE_SITE_URL", "https://trackweeb.com"),
  supportEmail: env("VITE_SUPPORT_EMAIL", "support@trackweeb.com"),
  supportPhone: env("VITE_SUPPORT_PHONE", "+1 (800) 555-0134"),
  twitterHandle: env("VITE_TWITTER_HANDLE", `@${name}`),
  logoLetter: env("VITE_APP_LOGO_LETTER", name.charAt(0).toUpperCase()),
  adminSuffix: env("VITE_ADMIN_SUFFIX", "Admin"),
  get adminTitle() {
    return env("VITE_ADMIN_TITLE", `${name} Admin`);
  },
  carrierLabel(modeDisplayName: string) {
    return `${name} ${modeDisplayName}`;
  },
} as const;

/** Hostname for SEO copy (no protocol). */
export function brandSiteHost() {
  try {
    return new URL(brand.siteUrl).host;
  } catch {
    return brand.siteUrl.replace(/^https?:\/\//, "");
  }
}

/** Page title suffix pattern: "About | Trackweeb" */
export function pageTitle(suffix: string) {
  return `${suffix} | ${brand.name}`;
}
