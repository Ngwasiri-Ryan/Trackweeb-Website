import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, Phone, Mail, Package, X } from "lucide-react";
import { brand } from "@/lib/brand";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/track", label: "Track Shipment" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[1000] w-full">
      <div className="hidden bg-primary text-primary-foreground md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2 text-xs">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone className="size-3.5" /> {brand.supportPhone}
            </span>
            <span className="flex items-center gap-2">
              <Mail className="size-3.5" /> {brand.supportEmail}
            </span>
          </div>
          <span>Mon – Sat: 08:00 – 20:00 · 24/7 shipment monitoring</span>
        </div>
      </div>

      <div className="border-b border-border bg-background/85 shadow-[0_1px_0_rgba(0,0,0,0.02)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="group flex items-center gap-2.5">
            <span
              className="flex size-9 items-center justify-center rounded text-accent-foreground transition-transform duration-300 group-hover:-translate-y-0.5"
              style={{ backgroundImage: "var(--gradient-accent)" }}
            >
              <Package className="size-5" />
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-primary">
              {brand.name}<span className="text-accent">.</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                activeProps={{ className: "text-accent after:scale-x-100" }}
                className="relative py-1 text-sm font-semibold text-foreground transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-accent hover:after:scale-x-100"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="btn-accent hidden px-5 py-2.5 text-sm sm:inline-flex"
            >
              Get a Quote
            </Link>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="rounded border border-border p-2 transition-colors hover:border-accent hover:text-accent lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-border bg-background px-6 py-3 lg:hidden">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="block border-b border-border py-3 text-sm font-semibold last:border-0"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}