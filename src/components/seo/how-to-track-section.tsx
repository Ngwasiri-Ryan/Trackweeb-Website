import { Link } from "@tanstack/react-router";
import { Barcode, Map, Search, Share2 } from "lucide-react";
import { brand } from "@/lib/brand";

const steps = [
  {
    icon: Search,
    title: "Enter your tracking number",
    body: "Use the code from your label, booking confirmation or receipt email — formats include TRK-2026-R-000001 and account-specific codes.",
  },
  {
    icon: Map,
    title: "View the live map",
    body: "See real route position, origin, destination, trip progress, distance, travel time and estimated arrival updated while in transit.",
  },
  {
    icon: Barcode,
    title: "Scan or download the barcode",
    body: "Every result includes a CODE128 barcode for warehouse scanners and dock teams — download the PNG for labels and manifests.",
  },
  {
    icon: Share2,
    title: "Share with your customer",
    body: "Copy a direct tracking link so buyers, consignees and partners can follow the shipment without logging in.",
  },
];

export function HowToTrackSection() {
  return (
    <section className="border-t border-border bg-secondary/30" aria-labelledby="how-to-track-heading">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 id="how-to-track-heading" className="font-display text-2xl font-bold sm:text-3xl">
          How to track a parcel or freight shipment online
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {brand.name}&apos;s free online tracker works for international parcels, pallet freight, air
          cargo and ocean containers. No account required — just your tracking number.
        </p>
        <ol className="mt-10 grid gap-6 md:grid-cols-2">
          {steps.map(({ icon: Icon, title, body }, index) => (
            <li key={title} className="surface-card flex gap-4 rounded-lg p-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/12 font-display text-sm font-bold text-accent">
                {index + 1}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <Icon className="size-4 text-accent" aria-hidden />
                  <h3 className="font-display text-base font-bold">{title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm text-muted-foreground">
          Ready to start?{" "}
          <Link to="/track" search={{ code: "" }} className="font-semibold text-accent hover:underline">
            Open the shipment tracker
          </Link>{" "}
          or learn about our{" "}
          <Link to="/services" className="font-semibold text-accent hover:underline">
            road, air and ocean freight services
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
