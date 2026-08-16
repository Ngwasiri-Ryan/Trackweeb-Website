import { createFileRoute } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import officeImg from "@/assets/contact-office.jpg";
import { submitContactForm } from "@/lib/api/contact";
import { PublicTrackError } from "@/lib/api/client";
import { brand, pageTitle } from "@/lib/brand";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: pageTitle("Contact — Offices, Phone & Quote Requests") },
      {
        name: "description",
        content: `Reach the ${brand.name} team by phone or email, request a freight quote, or visit our Rotterdam, Chicago and Singapore offices.`,
      },
      { property: "og:title", content: pageTitle("Contact — Offices, Phone & Quote Requests") },
      {
        property: "og:description",
        content: "Phone, email and office details, plus a quote request form.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  return (
    <>
      <section className="relative overflow-hidden">
        <img src={officeImg} alt={`${brand.name} head office building`} width={1200} height={800} className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0" style={{ backgroundImage: "var(--gradient-hero)" }} />
        <div className="relative mx-auto max-w-6xl px-6 py-24 text-primary-foreground">
          <p className="eyebrow text-primary-foreground/90">We're listening</p>
          <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">Contact us</h1>
          <p className="mt-4 max-w-xl text-lg opacity-90">
            A real person replies within one business day — usually much sooner.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="eyebrow">Direct lines</p>
          <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">Get in touch</h2>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="surface-card lift-on-hover flex gap-3 rounded-lg p-4">
              <Phone className="mt-0.5 size-5 shrink-0 text-accent" />
              <div>
                <p className="font-semibold">Phone</p>
                <p className="text-muted-foreground">{brand.supportPhone}</p>
              </div>
            </li>
            <li className="surface-card lift-on-hover flex gap-3 rounded-lg p-4">
              <Mail className="mt-0.5 size-5 shrink-0 text-accent" />
              <div>
                <p className="font-semibold">Email</p>
                <a
                  href={`mailto:${brand.supportEmail}`}
                  className="text-muted-foreground transition-colors hover:text-accent"
                >
                  {brand.supportEmail}
                </a>
              </div>
            </li>
            <li className="surface-card lift-on-hover flex gap-3 rounded-lg p-4">
              <Clock className="mt-0.5 size-5 shrink-0 text-accent" />
              <div>
                <p className="font-semibold">Opening hours</p>
                <p className="text-muted-foreground">Mon – Sat, 08:00 – 20:00 (CET)</p>
              </div>
            </li>
          </ul>

          <h3 className="mt-10 font-display text-xl font-bold">Our offices</h3>
          <div className="mt-4 space-y-4">
            {[
              ["Rotterdam (HQ)", "14 Harbour Gate, 3011 Rotterdam, Netherlands"],
              ["Chicago", "820 W Fulton Market, Chicago, IL 60607, USA"],
              ["Singapore", "9 Keppel Bay Drive, Singapore 098648"],
            ].map(([city, addr]) => (
              <div key={city} className="flex gap-3 rounded-lg border border-border bg-secondary/50 p-4 text-sm transition-colors hover:border-accent/50">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                <div>
                  <p className="font-semibold">{city}</p>
                  <p className="text-muted-foreground">{addr}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card rounded-lg p-8">
          <h2 className="font-display text-2xl font-bold">Request a quote</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Tell us the lane and the load — we'll price it within one business day.
          </p>
          {sent ? (
            <div className="mt-6 rounded-lg border border-success/40 bg-success/10 p-4 text-sm">
              <p className="font-semibold text-success">Message sent</p>
              <p className="mt-1 text-muted-foreground">
                {successMessage ??
                  `Thanks — your request has been sent to ${brand.name} support. We'll reply soon.`}
              </p>
            </div>
          ) : (
            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const data = new FormData(form);
                void (async () => {
                  setLoading(true);
                  setError(null);
                  try {
                    const res = await submitContactForm({
                      name: String(data.get("name") ?? "").trim(),
                      company: String(data.get("company") ?? "").trim() || undefined,
                      email: String(data.get("email") ?? "").trim(),
                      phone: String(data.get("phone") ?? "").trim() || undefined,
                      origin: String(data.get("origin") ?? "").trim(),
                      destination: String(data.get("destination") ?? "").trim(),
                      details: String(data.get("details") ?? "").trim(),
                    });
                    setSuccessMessage(res.message);
                    setSent(true);
                    form.reset();
                  } catch (err) {
                    setError(
                      err instanceof PublicTrackError
                        ? err.message
                        : `Something went wrong. Please try again or email ${brand.supportEmail}.`,
                    );
                  } finally {
                    setLoading(false);
                  }
                })();
              }}
            >
              {error && (
                <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm">
                  {error}
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" name="name" disabled={loading} />
                <Field label="Company" name="company" required={false} disabled={loading} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Email" name="email" type="email" disabled={loading} />
                <Field label="Phone" name="phone" type="tel" required={false} disabled={loading} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Origin" name="origin" disabled={loading} />
                <Field label="Destination" name="destination" disabled={loading} />
              </div>
              <label className="block text-sm">
                <span className="font-semibold">Shipment details</span>
                <textarea
                  name="details"
                  rows={5}
                  required
                  disabled={loading}
                  className="mt-1.5 w-full rounded border border-border bg-background p-3 text-sm outline-none focus:border-accent disabled:opacity-60"
                  placeholder="Weight, dimensions, pallet count, deadlines…"
                />
              </label>
              <button
                type="submit"
                className="btn-accent flex w-full items-center justify-center gap-2 px-6 py-3.5 text-sm disabled:opacity-60"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  "Send request"
                )}
              </button>
            </form>
          )}
          {sent && (
            <button
              type="button"
              className="mt-4 text-sm font-medium text-accent hover:underline"
              onClick={() => {
                setSent(false);
                setSuccessMessage(null);
                setError(null);
              }}
            >
              Send another request
            </button>
          )}
        </div>
      </section>

      <section className="border-t border-border">
        {import.meta.env.VITE_GOOGLE_MAPS_API_KEY ? (
          <iframe
            title={`${brand.name} head office location`}
            src={`https://www.google.com/maps/embed/v1/place?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}&q=51.9225,4.4792&zoom=13`}
            className="h-[420px] w-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="flex h-[420px] items-center justify-center bg-muted/30 text-sm text-muted-foreground">
            Google Maps embed requires VITE_GOOGLE_MAPS_API_KEY
          </div>
        )}
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = true,
  disabled = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  disabled?: boolean;
}) {
  return (
    <label className="block text-sm">
      <span className="font-semibold">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        disabled={disabled}
        className="mt-1.5 h-11 w-full rounded border border-border bg-background px-3 text-sm outline-none transition-shadow focus:border-accent focus:ring-2 focus:ring-accent/25 disabled:opacity-60"
      />
    </label>
  );
}
