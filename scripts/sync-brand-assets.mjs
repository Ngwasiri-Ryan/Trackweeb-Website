/**
 * Writes public/sitemap.xml and public/llms.txt from .env brand vars.
 * Runs before build so static SEO files match the deployed client brand.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadEnv() {
  const envPath = join(root, ".env");
  const vars = {};
  if (!existsSync(envPath)) return vars;
  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    vars[key] = value;
  }
  return vars;
}

const env = loadEnv();
const name = env.VITE_APP_NAME?.trim() || "Trackweeb";
const siteUrl = (env.VITE_SITE_URL?.trim() || "https://trackweeb.com").replace(/\/$/, "");
const supportEmail = env.VITE_SUPPORT_EMAIL?.trim() || "support@trackweeb.com";
const tagline =
  env.VITE_APP_TAGLINE?.trim() ||
  "Global freight forwarder and parcel delivery with live online shipment tracking.";

const routes = ["/", "/track", "/services", "/about", "/contact"];
const changefreq = { "/": "weekly", "/track": "daily" };
const priority = { "/": "1.0", "/track": "0.95" };

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes
  .map(
    (path) => `  <url>
    <loc>${siteUrl}${path === "/" ? "/" : path}</loc>
    <changefreq>${changefreq[path] ?? "monthly"}</changefreq>
    <priority>${priority[path] ?? "0.85"}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${siteUrl}${path === "/" ? "/" : path}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${path === "/" ? "/" : path}"/>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

const llms = `# ${name} — logistics & shipment tracking

> ${name} is a global freight forwarder and parcel delivery company with live online shipment tracking across 42 countries.

## Key pages
- Home: /
- Track shipment: /track
- Services: /services
- About ${name}: /about
- Contact: /contact

## Support
- Email: ${supportEmail}

## Summary
${tagline}
`;

writeFileSync(join(root, "public", "sitemap.xml"), sitemap);
writeFileSync(join(root, "public", "llms.txt"), llms);
console.log(`[sync-brand-assets] Updated sitemap + llms for ${name} (${siteUrl})`);
