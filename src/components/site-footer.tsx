import { Link } from "@tanstack/react-router";
import { Package, MapPin, Phone, Mail } from "lucide-react";
import { brand } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-primary text-primary-foreground">
      <div aria-hidden className="grid-pattern absolute inset-0 opacity-25" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span
              className="flex size-9 items-center justify-center rounded text-accent-foreground"
              style={{ backgroundImage: "var(--gradient-accent)" }}
            >
              <Package className="size-5" />
            </span>
            <span className="font-display text-xl font-bold">{brand.name}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed opacity-80">
            A global freight and parcel network moving over 1.2 million shipments a year across 42
            countries.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold tracking-widest uppercase after:mt-3 after:block after:h-0.5 after:w-8 after:bg-accent">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm opacity-80">
            <li><Link to="/about" className="transition-colors hover:text-accent">About Us</Link></li>
            <li><Link to="/services" className="transition-colors hover:text-accent">Services</Link></li>
            <li><Link to="/track" className="transition-colors hover:text-accent">Track Shipment</Link></li>
            <li><Link to="/contact" className="transition-colors hover:text-accent">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold tracking-widest uppercase after:mt-3 after:block after:h-0.5 after:w-8 after:bg-accent">Solutions</h3>
          <ul className="mt-4 space-y-2.5 text-sm opacity-80">
            <li>Road freight</li>
            <li>Air freight</li>
            <li>Ocean freight</li>
            <li>Warehousing</li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold tracking-widest uppercase after:mt-3 after:block after:h-0.5 after:w-8 after:bg-accent">Head office</h3>
          <ul className="mt-4 space-y-3 text-sm opacity-80">
            <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-accent" /> 14 Harbour Gate, Rotterdam, NL</li>
            <li className="flex gap-2"><Phone className="mt-0.5 size-4 shrink-0 text-accent" /> {brand.supportPhone}</li>
            <li className="flex gap-2"><Mail className="mt-0.5 size-4 shrink-0 text-accent" /> {brand.supportEmail}</li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-5 text-xs opacity-70 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {brand.legalName}. All rights reserved.</span>
          <span>Demo data — no live carrier connection yet.</span>
        </div>
      </div>
    </footer>
  );
}