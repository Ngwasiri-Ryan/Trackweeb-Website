import type { FaqItem } from "./meta";
import { brand, brandSiteHost } from "../brand";

const N = brand.name;
const HOST = brandSiteHost();
const EMAIL = brand.supportEmail;

/** Testimonials used for Review schema and on-page social proof. */
export const CUSTOMER_REVIEWS = [
  {
    author: "Marta Silva",
    role: "Supply Chain Lead, Norvela",
    quote: "Our customs clearance time dropped from four days to under one.",
    rating: 5,
  },
  {
    author: "Daniel Okoro",
    role: "Head of Ops, Kestrel Goods",
    quote: "The tracking page cut our where-is-my-order tickets by half.",
    rating: 5,
  },
  {
    author: "Anke Weber",
    role: "Logistics Manager, Baumer AG",
    quote: "They rerouted a delayed container overnight and told us before we asked.",
    rating: 5,
  },
] as const;

export const HOME_FAQS: FaqItem[] = [
  {
    question: `How do I track my ${N} shipment online?`,
    answer:
      "Go to the Track shipment page and enter your tracking number from your booking confirmation, label or receipt email. You will instantly see live map position, ETA, barcode, trip progress and full scan history.",
  },
  {
    question: "What is the best way to track an international parcel?",
    answer: `${N} supports international parcel and freight tracking across 42 countries. Enter your TRK tracking code to follow road, air or ocean legs on one map with honest arrival estimates.`,
  },
  {
    question: "Can I track freight shipments and pallets, not just parcels?",
    answer: `Yes. ${N} tracks pallets, LTL road freight, FCL and LCL ocean containers, and air cargo — all with the same live map, milestone timeline and delay alerts.`,
  },
  {
    question: `What freight modes does ${N} support?`,
    answer:
      "Road freight across Europe and North America, air freight from 38 airport hubs, ocean freight from 21 ports, plus bonded warehousing and AEO-F customs brokerage.",
  },
  {
    question: `How accurate are ${N} delivery ETAs?`,
    answer:
      "ETAs use route distance, transport mode speed and live GPS progress. When delays or customs holds occur, the estimated arrival updates automatically on your tracking page.",
  },
  {
    question: `Does ${N} offer real-time shipment tracking?`,
    answer:
      "Every active shipment shows a live position on an interactive map, current speed where applicable, trip progress percentage and revised ETA — updated continuously while in transit.",
  },
  {
    question: `Where are ${N} offices located?`,
    answer: `Head office in Rotterdam, Netherlands, with regional hubs in Chicago, USA and Singapore. Contact ${EMAIL} or request a freight quote online.`,
  },
  {
    question: `Is ${N} shipment tracking free?`,
    answer: `Yes. Public shipment tracking is free for all ${N} customers. Enter your tracking number on ${HOST} to view status without logging in.`,
  },
];

export const TRACK_FAQS: FaqItem[] = [
  {
    question: `Where do I find my ${N} tracking number?`,
    answer:
      "Your tracking number is on the shipping label, booking confirmation PDF and receipt email. Formats include TRK-2026-R-000001 or custom codes assigned by your account manager.",
  },
  {
    question: "How do I track a package without an account?",
    answer:
      "No account is required. Paste or scan your tracking code on this page to open the live map, barcode and delivery timeline instantly.",
  },
  {
    question: "Why did my shipment dot stop moving on the map?",
    answer:
      "When a delay is recorded, the vehicle icon pauses at its last known position and the revised ETA is displayed until the shipment resumes.",
  },
  {
    question: "Can I share my tracking link with customers?",
    answer:
      "Use the Share button on your results page to copy a direct URL containing your tracking code — ideal for B2B buyers and end recipients.",
  },
  {
    question: "Does the tracking page show a barcode?",
    answer:
      "Yes. Each result includes a scannable CODE128 barcode generated from your tracking number, plus a download option for warehouse and dock scanning.",
  },
  {
    question: "What information appears on the live tracking map?",
    answer:
      "Origin and destination, real route polyline, current location label, transport mode, distance, travel time, speed when in transit, and percent complete.",
  },
];

export const SERVICES_FAQS: FaqItem[] = [
  {
    question: `Does ${N} provide live tracking on all freight services?`,
    answer:
      "Yes. Road, air and ocean shipments all include live map tracking, milestone scans, barcode lookup and proactive email alerts when status changes.",
  },
  {
    question: `Can ${N} handle customs clearance and bonded storage?`,
    answer: `${N} is AEO-F accredited for customs brokerage and operates 18 bonded warehouses with pick, pack, labelling and returns processing.`,
  },
  {
    question: `What is the difference between road, air and ocean freight at ${N}?`,
    answer:
      "Road freight suits regional pallet and groupage moves. Air freight is fastest for time-critical cargo. Ocean freight offers cost-effective LCL and FCL for international volume.",
  },
  {
    question: `How do I get a freight quote from ${N}?`,
    answer:
      "Submit origin, destination and cargo details on the Contact page. A named account manager responds within one business day with lane pricing.",
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: `How fast does ${N} respond to quote requests?`,
    answer:
      "Most freight quote requests receive a response within one business day — often the same day for European and North American lanes.",
  },
  {
    question: "What details should I include in a freight quote request?",
    answer:
      "Include origin, destination, gross weight, dimensions, pallet count, incoterms, required delivery date and any special handling such as ADR or temperature control.",
  },
];

export const KEYWORD_HUB_LINKS = [
  { to: "/track", label: "Track a parcel or freight shipment online" },
  { to: "/services", label: "Road, air and ocean freight services" },
  { to: "/services", label: "International shipping and customs brokerage" },
  { to: "/about", label: `About ${N} logistics network` },
  { to: "/contact", label: "Request a freight quote" },
  { to: "/contact", label: `Contact ${N} support` },
] as const;
