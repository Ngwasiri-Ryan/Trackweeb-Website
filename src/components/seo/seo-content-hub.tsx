import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Package, Radar, Route } from "lucide-react";
import { brand } from "@/lib/brand";

const pillars = [
  {
    icon: Radar,
    title: "Live shipment tracking",
    body: "Follow parcels, pallets and containers on a real-time map with honest ETAs, delay alerts and milestone scans — the same visibility your account manager sees.",
  },
  {
    icon: Route,
    title: "International freight forwarding",
    body: "Road groupage across Europe, priority air lanes from 38 hubs and ocean LCL/FCL from 21 ports — one provider from pickup to proof of delivery.",
  },
  {
    icon: Package,
    title: "Parcel & B2B logistics",
    body: `From single-carton e-commerce parcels to full-truck ADR loads, ${brand.name} scales with bonded warehousing, customs clearance and returns handling.`,
  },
  {
    icon: MapPin,
    title: "Global hub network",
    body: "Rotterdam headquarters plus Chicago and Singapore regional hubs — 42 countries, 18 facilities and 1.2 million tracked movements per year.",
  },
];

export function SeoContentHub() {
  return (
    <section className="border-t border-border bg-background" aria-labelledby="logistics-platform-heading">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-3xl">
          <h2 id="logistics-platform-heading" className="font-display text-2xl font-bold sm:text-3xl">
            International freight tracking &amp; parcel delivery platform
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {brand.name} is a logistics company built for businesses that need more than a status code.
            Our public{" "}
            <Link to="/track" className="font-semibold text-accent hover:underline">
              shipment tracker
            </Link>{" "}
            shows live GPS position, route progress, barcode lookup and revised arrival times for
            road, air and ocean freight — so your team and your customers always know where cargo is
            and when it lands.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Whether you ship e-commerce parcels to consumers or palletised B2B freight across
            borders, {brand.name} combines{" "}
            <Link to="/services" className="font-semibold text-accent hover:underline">
              freight forwarding services
            </Link>
            , AEO-F customs brokerage and 24/7 monitoring on one platform. Request a lane quote in
            minutes or{" "}
            <Link to="/contact" className="font-semibold text-accent hover:underline">
              contact our support team
            </Link>{" "}
            for active shipments.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {pillars.map(({ icon: Icon, title, body }) => (
            <article key={title} className="surface-card rounded-lg p-6">
              <Icon className="size-6 text-accent" aria-hidden />
              <h3 className="mt-3 font-display text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/track" className="btn-accent inline-flex items-center gap-2 px-6 py-3 text-sm">
            Track a shipment <ArrowRight className="size-4" />
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-accent/50"
          >
            Explore freight services
          </Link>
        </div>
      </div>
    </section>
  );
}
