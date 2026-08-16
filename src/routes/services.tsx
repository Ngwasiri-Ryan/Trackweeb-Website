import { createFileRoute, Link } from "@tanstack/react-router";
import { Boxes, Check, FileCheck2, Plane, Ship, Truck } from "lucide-react";
import { brand, pageTitle } from "@/lib/brand";
import seaImg from "@/assets/service-sea.jpg";
import airImg from "@/assets/service-air.jpg";
import groundImg from "@/assets/service-ground.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: pageTitle("Services — Road, Air & Ocean Freight") },
      {
        name: "description",
        content: `Road, air and ocean freight, bonded warehousing and customs brokerage — with live tracking on every service ${brand.name} operates.`,
      },
      { property: "og:title", content: pageTitle("Services — Road, Air & Ocean Freight") },
      {
        property: "og:description",
        content: "Freight, warehousing and customs brokerage with live tracking on every shipment.",
      },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    img: groundImg,
    icon: Truck,
    title: "Road freight",
    copy: "Groupage, part-load and full-truck movements across Europe and North America with same-day pickup windows.",
    points: ["Same-day collection", "Tail-lift and ADR options", "Live driver ETA"],
  },
  {
    img: airImg,
    icon: Plane,
    title: "Air freight",
    copy: "Priority and economy air lanes from 38 hubs, including temperature-controlled and dangerous-goods handling.",
    points: ["Next-morning priority", "IATA-certified packing", "Airport-to-door delivery"],
  },
  {
    img: seaImg,
    icon: Ship,
    title: "Ocean freight",
    copy: "LCL consolidation and FCL sailings out of 21 ports with port-level milestone reporting and demurrage watch.",
    points: ["Weekly LCL consolidations", "FCL 20ft / 40ft / HC", "Demurrage monitoring"],
  },
];

function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div aria-hidden className="grid-pattern absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-6xl px-6 py-20">
          <p className="eyebrow text-primary-foreground/90">End to end</p>
          <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">Our services</h1>
          <p className="mt-4 max-w-xl text-lg opacity-90">
            One provider for the whole journey — pickup, linehaul, customs, storage and last mile.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-20 px-6 py-20">
        {services.map((s, i) => (
          <article key={s.title} className="grid items-center gap-12 lg:grid-cols-2">
            <div className={`img-zoom relative overflow-hidden rounded-lg border border-border ${i % 2 ? "lg:order-2" : ""}`} style={{ boxShadow: "var(--shadow-elegant)" }}>
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                width={1200}
                height={800}
                className="w-full object-cover"
              />
              <span className="absolute top-5 left-5 rounded bg-background/90 px-3 py-1 font-display text-xs font-bold tracking-widest uppercase text-primary backdrop-blur">
                0{i + 1}
              </span>
            </div>
            <div>
              <span className="flex size-12 items-center justify-center rounded bg-accent/12 text-accent">
                <s.icon className="size-6" />
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.copy}</p>
              <ul className="mt-6 space-y-2.5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 rounded border border-border bg-secondary/50 px-4 py-2.5 text-sm font-medium">
                    <Check className="size-4 shrink-0 text-success" /> {p}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-16 sm:grid-cols-2">
          {[
            { icon: Boxes, title: "Warehousing & fulfilment", copy: "18 bonded facilities with pick, pack, labelling and returns processing." },
            { icon: FileCheck2, title: "Customs brokerage", copy: "AEO-F accredited clearance, duty deferment and tariff classification support." },
          ].map((s) => (
            <div key={s.title} className="surface-card lift-on-hover rounded-lg p-8">
              <span className="flex size-11 items-center justify-center rounded bg-accent/12 text-accent">
                <s.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-16 sm:flex-row sm:items-center">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">Already shipping with us?</h2>
        <Link to="/track" className="btn-accent px-7 py-3 text-sm">
          Track your shipment
        </Link>
      </section>
    </>
  );
}