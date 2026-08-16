import { Plane, Ship, Train, Truck } from "lucide-react";
import type { Shipment } from "@/lib/shipments";

const MODE_META: Record<
  string,
  { label: string; icon: typeof Truck; className: string }
> = {
  road: { label: "Road", icon: Truck, className: "bg-teal-500/15 text-teal-700 dark:text-teal-400" },
  rail: { label: "Rail", icon: Train, className: "bg-violet-500/15 text-violet-700 dark:text-violet-400" },
  air: { label: "Air", icon: Plane, className: "bg-blue-500/15 text-blue-700 dark:text-blue-400" },
  sea: { label: "Sea", icon: Ship, className: "bg-sky-600/15 text-sky-700 dark:text-sky-400" },
};

export function ModeBadge({ modeCode, displayName }: { modeCode: string; displayName: string }) {
  const meta = MODE_META[modeCode] ?? {
    label: displayName,
    icon: Truck,
    className: "bg-secondary text-foreground",
  };
  const Icon = meta.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${meta.className}`}
    >
      <Icon className="size-3.5" />
      {meta.label}
    </span>
  );
}

export function MapLiveOverlay({
  shipment,
  showLiveSpeed,
}: {
  shipment: Shipment;
  showLiveSpeed: boolean;
}) {
  const location =
    shipment.currentLocationText ??
    shipment.currentPosition?.label ??
    (shipment.rawStatus === "booked" ? shipment.origin : "In transit");

  return (
    <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex flex-col gap-2 sm:inset-x-4 sm:bottom-4">
      <div className="pointer-events-auto max-w-md rounded-lg border border-border/80 bg-card/95 p-3 shadow-lg backdrop-blur-sm">
        <div className="flex flex-wrap items-center gap-2">
          <ModeBadge modeCode={shipment.modeCode} displayName={shipment.modeDisplayName} />
          {showLiveSpeed && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
              <span className="size-1.5 animate-pulse rounded-full bg-accent" />
              Live
            </span>
          )}
        </div>
        <p className="mt-2 text-sm font-semibold text-foreground">{location}</p>
        {showLiveSpeed && shipment.speedKmh != null && (
          <p className="text-xs text-muted-foreground">
            Moving at {Math.round(shipment.speedKmh)} km/h
          </p>
        )}
        {shipment.isDelayed && (
          <p className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-400">
            Delayed — holding position
          </p>
        )}
      </div>
    </div>
  );
}
