import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Globe2, Leaf, Users } from "lucide-react";
import { brand, pageTitle } from "@/lib/brand";
import teamImg from "@/assets/about-team.jpg";
import heroImg from "@/assets/hero-warehouse.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: pageTitle("About — Our Story, Network & People") },
      {
        name: "description",
        content: `Founded in Rotterdam in 2009, ${brand.name} operates 18 warehouses and a global freight network with a named account manager on every shipment.`,
      },
      { property: "og:title", content: pageTitle("About — Our Story, Network & People") },
      {
        property: "og:description",
        content: "From a six-van courier to a global forwarder across 42 countries.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <img src={heroImg} alt={`${brand.name} distribution centre`} width={1600} height={912} className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0" style={{ backgroundImage: "var(--gradient-hero)" }} />
        <div className="relative mx-auto max-w-6xl px-6 py-24 text-primary-foreground">
          <p className="eyebrow text-primary-foreground/90">Since 2009</p>
          <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">About {brand.name}</h1>
          <p className="mt-4 max-w-xl text-lg opacity-90">
            Sixteen years of moving other people's cargo like it's our own.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="mt-3 font-display text-3xl font-bold">From six vans to 42 countries</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {brand.name} started in 2009 with six vans running between Rotterdam and Antwerp. Our first
            customers were small manufacturers who were tired of calling a hotline and being told
            "it's in the system".
          </p>
          <p className="mt-4 border-l-2 border-accent/50 pl-4 leading-relaxed text-muted-foreground">
            Today we operate 18 bonded warehouses, charter air capacity from 38 hubs and consolidate
            ocean freight out of 21 ports. The tracking platform you use is the same one our own
            dispatchers work from — no filtered version, no delayed feed.
          </p>
          <Link
            to="/contact"
            className="btn-accent mt-8 px-6 py-3 text-sm"
          >
            Talk to our team
          </Link>
        </div>
        <div className="relative">
          <div className="absolute -right-4 -bottom-4 hidden size-full rounded-lg border border-accent/40 lg:block" />
          <div className="img-zoom relative overflow-hidden rounded-lg border border-border" style={{ boxShadow: "var(--shadow-elegant)" }}>
            <img
              src={teamImg}
              alt={`${brand.name} operations team at work`}
              loading="lazy"
              width={1200}
              height={800}
              className="w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="eyebrow">Our values</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">What we stand for</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Users, title: "Named ownership", copy: "One account manager per client — not a ticket queue." },
              { icon: Globe2, title: "Global reach", copy: "Own operations in 42 countries and vetted partners beyond." },
              { icon: Award, title: "Certified quality", copy: "ISO 9001, AEO-F and IATA CASS accredited." },
              { icon: Leaf, title: "Lower emissions", copy: "62% of the road fleet is electric or HVO-powered." },
            ].map((v) => (
              <div key={v.title} className="surface-card lift-on-hover rounded-lg p-6">
                <span className="flex size-11 items-center justify-center rounded bg-accent/12 text-accent">
                  <v.icon className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="eyebrow">The team</p>
        <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Leadership</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[
            ["Elise Vermeer", "Chief Executive Officer", "EV"],
            ["Tomás Rocha", "Director of Operations", "TR"],
            ["Sana Idrissi", "Head of Customer Care", "SI"],
          ].map(([name, role, initials]) => (
            <div key={name} className="surface-card lift-on-hover rounded-lg p-8 text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground ring-4 ring-accent/15">
                {initials}
              </div>
              <p className="mt-5 font-display text-lg font-bold">{name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
