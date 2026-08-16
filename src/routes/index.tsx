import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Plane, Ship, Truck, Search, Clock, ShieldCheck, Bell, ArrowRight, Warehouse } from "lucide-react";
import { brand } from "@/lib/brand";
import heroImg from "@/assets/hero-warehouse.jpg";
import seaImg from "@/assets/service-sea.jpg";
import airImg from "@/assets/service-air.jpg";
import groundImg from "@/assets/service-ground.jpg";
import teamImg from "@/assets/about-team.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${brand.name} — Global Freight, Parcel Delivery & Live Tracking` },
      { name: "description", content: brand.description },
      { property: "og:title", content: `${brand.name} — Global Freight, Parcel Delivery & Live Tracking` },
      { property: "og:description", content: brand.description },
    ],
  }),
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img
          src={heroImg}
          alt={`Delivery trucks loading at a ${brand.name} distribution warehouse at sunset`}
          width={1600}
          height={912}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0" style={{ backgroundImage: "var(--gradient-hero)" }} />
        <div className="relative mx-auto max-w-6xl px-6 py-24 text-primary-foreground lg:py-36">
          <p className="eyebrow text-primary-foreground/90">Logistics · Freight · Last mile</p>
          <h1 className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-[4.25rem]">
            Delivering on time,
            <span className="block text-accent">across 42 countries</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed opacity-90">
            Road, air and ocean freight backed by a tracking platform that tells you the truth about
            where your goods are.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate({ to: "/track", search: { code: query.trim() } });
            }}
            className="mt-9 flex max-w-xl flex-col gap-3 rounded-lg border border-primary-foreground/15 bg-primary/25 p-3 backdrop-blur sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter tracking number"
                aria-label="Tracking number"
                className="h-12 w-full rounded border border-border bg-background pr-4 pl-11 text-sm text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-accent/30"
              />
            </div>
            <button type="submit" className="btn-accent h-12 px-7 text-sm">
              Track now <ArrowRight className="size-4" />
            </button>
          </form>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-medium tracking-wide uppercase opacity-80">
            <span className="flex items-center gap-2"><ShieldCheck className="size-4 text-accent" /> ISO 9001 · AEO-F</span>
            <span className="flex items-center gap-2"><Clock className="size-4 text-accent" /> 98.4% on time</span>
            <span className="flex items-center gap-2"><Warehouse className="size-4 text-accent" /> 18 bonded hubs</span>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="grid-pattern border-b border-border bg-secondary">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden px-6 py-10 lg:grid-cols-4">
          {[
            ["42", "Countries served"],
            ["1.2M", "Shipments per year"],
            ["98.4%", "On-time delivery"],
            ["24/7", "Customer support"],
          ].map(([n, l], i) => (
            <div key={l} className={i ? "lg:border-l lg:border-border lg:pl-8" : ""}>
              <p className="font-display text-4xl font-extrabold tracking-tight text-primary">{n}</p>
              <p className="mt-1 text-sm text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">What we do</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Complete logistics services
          </h2>
          <p className="mt-3 text-muted-foreground">
            From a single pallet to full container loads, we handle the paperwork, the customs and
            the miles in between.
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            { img: groundImg, icon: Truck, title: "Road freight", copy: "1,400 daily routes across 22 countries with same-day pickup windows." },
            { img: airImg, icon: Plane, title: "Air freight", copy: "Next-morning priority lanes from 38 airport hubs worldwide." },
            { img: seaImg, icon: Ship, title: "Ocean freight", copy: "LCL and FCL sailings with port-level milestone reporting." },
          ].map((s) => (
            <article
              key={s.title}
              className="surface-card lift-on-hover group relative flex flex-col overflow-hidden rounded-lg"
            >
              <div className="img-zoom relative h-48 overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="size-full object-cover"
                />
              </div>
              <span className="absolute top-[10.5rem] left-6 z-10 flex size-11 items-center justify-center rounded bg-accent text-accent-foreground shadow-lg">
                <s.icon className="size-5" />
              </span>
              <div className="flex flex-1 flex-col p-6 pt-9">
                <h3 className="font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.copy}</p>
                <Link
                  to="/services"
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-accent"
                >
                  Learn more
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* About split */}
      <section className="border-y border-border bg-secondary">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -top-4 -left-4 hidden size-full rounded-lg border border-accent/40 lg:block" />
            <div className="img-zoom relative overflow-hidden rounded-lg border border-border" style={{ boxShadow: "var(--shadow-elegant)" }}>
              <img
                src={teamImg}
                alt={`${brand.name} operations team reviewing shipment data`}
                loading="lazy"
                width={1200}
                height={800}
                className="w-full object-cover"
              />
            </div>
          </div>
          <div>
            <p className="eyebrow">Why {brand.name}</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              A carrier that answers the phone
            </h2>
            <p className="mt-4 text-muted-foreground">
              Founded in Rotterdam in 2009, {brand.name} grew from a six-van courier into a global
              forwarder. What hasn't changed is that a named account manager owns every shipment.
            </p>
            <ul className="mt-6 space-y-4">
              {[
                { icon: Bell, title: "Proactive alerts", copy: "A message the moment status changes — no refreshing." },
                { icon: Clock, title: "Honest ETAs", copy: "Windows updated for weather, customs and hub delays." },
                { icon: ShieldCheck, title: "Chain of custody", copy: "Every scan, handler and facility recorded." },
                { icon: Warehouse, title: "Bonded warehousing", copy: "18 facilities with pick, pack and returns handling." },
              ].map((f) => (
                <li key={f.title} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded bg-accent/12 text-accent">
                    <f.icon className="size-4.5" />
                  </span>
                  <div>
                    <p className="font-semibold">{f.title}</p>
                    <p className="text-sm text-muted-foreground">{f.copy}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              More about us <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="eyebrow">Client stories</p>
        <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">What our clients say</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            ["“Our customs clearance time dropped from four days to under one.”", "Marta Silva", "Supply Chain Lead, Norvela"],
            ["“The tracking page cut our 'where is my order' tickets by half.”", "Daniel Okoro", "Head of Ops, Kestrel Goods"],
            ["“They rerouted a delayed container overnight and told us before we asked.”", "Anke Weber", "Logistics Manager, Baumer AG"],
          ].map(([quote, name, role]) => (
            <figure key={name} className="surface-card lift-on-hover relative rounded-lg p-7">
              <span aria-hidden className="font-display text-5xl leading-none font-extrabold text-accent/25">“</span>
              <blockquote className="mt-1 text-sm leading-relaxed">{quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <span className="flex size-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {String(name).split(" ").map((w) => w[0]).join("")}
                </span>
                <span>
                  <p className="text-sm font-semibold">{name}</p>
                  <p className="text-xs text-muted-foreground">{role}</p>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div aria-hidden className="grid-pattern absolute inset-0 opacity-30" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-16 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Need a quote for your next shipment?</h2>
            <p className="mt-1 opacity-85">Tell us the lane and weight — we'll price it within one business day.</p>
          </div>
          <Link to="/contact" className="btn-accent px-7 py-3 text-sm">
            Request a quote <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
