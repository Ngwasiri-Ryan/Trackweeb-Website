import { absoluteUrl, SITE } from "./config";

export type FaqItem = { question: string; answer: string };

export type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogType?: "website" | "article" | "profile";
  ogImage?: string;
  ogImageAlt?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
};

function jsonLdMetaBlocks(schemas: PageSeoInput["jsonLd"]) {
  if (!schemas) return [];
  const list = Array.isArray(schemas) ? schemas : [schemas];
  return list.map((schema) => ({ "script:ld+json": schema }));
}

export function buildPageHead(input: PageSeoInput) {
  const url = absoluteUrl(input.path);
  const image = input.ogImage ?? SITE.defaultOgImage;
  const imageAlt = input.ogImageAlt ?? SITE.ogImageAlt;
  const keywords = [...SITE.brandKeywords, ...(input.keywords ?? [])].join(", ");
  const robots = input.noindex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  return {
    meta: [
      { title: input.title },
      { name: "description", content: input.description },
      { name: "keywords", content: keywords },
      { name: "author", content: SITE.legalName },
      { name: "publisher", content: SITE.legalName },
      { name: "application-name", content: SITE.name },
      { name: "theme-color", content: "#1f3b63" },
      { name: "color-scheme", content: "light dark" },
      { name: "robots", content: robots },
      { name: "googlebot", content: robots },
      { name: "bingbot", content: robots },
      { name: "format-detection", content: "telephone=yes" },
      { name: "geo.region", content: "NL-ZH" },
      { name: "geo.placename", content: "Rotterdam" },
      { name: "geo.position", content: `${SITE.geo.latitude};${SITE.geo.longitude}` },
      { name: "ICBM", content: `${SITE.geo.latitude}, ${SITE.geo.longitude}` },
      { property: "og:site_name", content: SITE.name },
      { property: "og:locale", content: SITE.locale },
      { property: "og:type", content: input.ogType ?? "website" },
      { property: "og:title", content: input.title },
      { property: "og:description", content: input.description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:secure_url", content: image },
      { property: "og:image:alt", content: imageAlt },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: SITE.twitter },
      { name: "twitter:creator", content: SITE.twitter },
      { name: "twitter:title", content: input.title },
      { name: "twitter:description", content: input.description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: imageAlt },
      ...jsonLdMetaBlocks(input.jsonLd),
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", href: url, hrefLang: SITE.language },
      { rel: "alternate", href: url, hrefLang: "x-default" },
    ],
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${absoluteUrl("/")}#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: absoluteUrl("/"),
    logo: `${absoluteUrl("/")}favicon.ico`,
    description: SITE.description,
    foundingDate: SITE.foundingDate,
    email: SITE.email,
    telephone: SITE.phone,
    sameAs: SITE.sameAs,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: SITE.email,
        telephone: SITE.phone,
        areaServed: "Worldwide",
        availableLanguage: ["English", "Dutch", "German", "French"],
      },
    ],
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl("/")}#website`,
    name: SITE.name,
    url: absoluteUrl("/"),
    description: SITE.description,
    publisher: { "@id": `${absoluteUrl("/")}#organization` },
    inLanguage: SITE.language,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${absoluteUrl("/track")}?code={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function webPageSchema(input: {
  path: string;
  title: string;
  description: string;
  type?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": input.type ?? "WebPage",
    "@id": `${absoluteUrl(input.path)}#webpage`,
    url: absoluteUrl(input.path),
    name: input.title,
    description: input.description,
    isPartOf: { "@id": `${absoluteUrl("/")}#website` },
    about: { "@id": `${absoluteUrl("/")}#organization` },
    inLanguage: SITE.language,
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LogisticsService",
    "@id": `${absoluteUrl("/contact")}#business`,
    name: SITE.legalName,
    image: SITE.defaultOgImage,
    url: absoluteUrl("/"),
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "20:00",
      },
    ],
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: SITE.geo.latitude,
        longitude: SITE.geo.longitude,
      },
      geoRadius: "20000000",
    },
  };
}

export function serviceCatalogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE.name} logistics services`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "Service",
          name: "Road freight",
          description:
            "Groupage, part-load and full-truck road freight across Europe and North America with live driver ETA.",
          provider: { "@id": `${absoluteUrl("/")}#organization` },
          areaServed: "Europe, North America",
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "Service",
          name: "Air freight",
          description:
            "Priority and economy air freight from 38 airport hubs with IATA-certified handling.",
          provider: { "@id": `${absoluteUrl("/")}#organization` },
        },
      },
      {
        "@type": "ListItem",
        position: 3,
        item: {
          "@type": "Service",
          name: "Ocean freight",
          description: "LCL and FCL ocean freight with port-level milestone reporting.",
          provider: { "@id": `${absoluteUrl("/")}#organization` },
        },
      },
      {
        "@type": "ListItem",
        position: 4,
        item: {
          "@type": "Service",
          name: "Customs brokerage",
          description: "AEO-F accredited customs clearance and tariff classification.",
          provider: { "@id": `${absoluteUrl("/")}#organization` },
        },
      },
    ],
  };
}

export function trackingAppSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE.name} Shipment Tracker`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: absoluteUrl("/track"),
    description:
      "Track parcels and freight shipments in real time on a live map with ETA, barcode lookup and full scan history.",
    browserRequirements: "Requires JavaScript",
    featureList: [
      "Live GPS map tracking",
      "Barcode scan lookup",
      "Estimated arrival time",
      "Trip progress percentage",
      "Shipment milestone timeline",
    ],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    provider: { "@id": `${absoluteUrl("/")}#organization` },
  };
}

export function howToTrackSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to track a ${SITE.name} shipment`,
    description: "Step-by-step guide to track parcels and freight online with live map and ETA.",
    totalTime: "PT1M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Find your tracking number",
        text: "Locate your TRK tracking code on the shipping label, booking confirmation or receipt email.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: `Open the ${SITE.name} tracking page`,
        text: "Visit the Track shipment page and enter your tracking number in the search box.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "View live status",
        text: "See your shipment on the live map with ETA, barcode, progress and full scan history.",
      },
    ],
  };
}

export function reviewsSchema(
  reviews: Array<{ author: string; quote: string; rating: number }>,
) {
  return reviews.map((review) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    author: { "@type": "Person", name: review.author },
    reviewBody: review.quote,
    reviewRating: {
      "@type": "Rating",
      ratingValue: review.rating,
      bestRating: 5,
    },
    itemReviewed: { "@id": `${absoluteUrl("/")}#organization` },
  }));
}

export function aggregateRatingSchema(ratingValue: number, reviewCount: number) {
  return {
    "@context": "https://schema.org",
    "@type": "AggregateRating",
    ratingValue: ratingValue.toFixed(1),
    reviewCount,
    bestRating: 5,
    worstRating: 1,
  };
}

export function siteNavigationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    name: "Main navigation",
    url: absoluteUrl("/"),
    hasPart: [
      { "@type": "WebPage", name: "Home", url: absoluteUrl("/") },
      { "@type": "WebPage", name: "Track shipment", url: absoluteUrl("/track") },
      { "@type": "WebPage", name: "Services", url: absoluteUrl("/services") },
      { "@type": "WebPage", name: "About", url: absoluteUrl("/about") },
      { "@type": "WebPage", name: "Contact", url: absoluteUrl("/contact") },
    ],
  };
}

/** Enhanced organization with ratings and service catalog reference. */
export function organizationSchemaEnhanced(
  reviews: Array<{ author: string; quote: string; rating: number }>,
) {
  const avg =
    reviews.reduce((sum, r) => sum + r.rating, 0) / Math.max(reviews.length, 1);

  return {
    ...organizationSchema(),
    aggregateRating: aggregateRatingSchema(avg, reviews.length),
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      reviewBody: r.quote,
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
    })),
    knowsAbout: [
      "Freight forwarding",
      "Parcel delivery",
      "Shipment tracking",
      "Customs brokerage",
      "Supply chain logistics",
      "International shipping",
    ],
    slogan: SITE.tagline,
  };
}
