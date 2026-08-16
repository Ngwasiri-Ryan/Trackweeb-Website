import type { ReactNode } from "react";
import { AlertTriangle, Calendar, Clock, Package, Route, Sparkles } from "lucide-react";
import type { Shipment } from "@/lib/shipments";
import { ModeBadge } from "@/components/track/map-live-overlay";

function DetailRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border/60 py-3 last:border-0">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-right text-sm font-semibold">{value}</dd>
    </div>
  );
}

function NextMilestone({ shipment }: { shipment: Shipment }) {
  if (shipment.rawStatus === "delivered") return null;

  const pending = shipment.events.filter((e) => e.status === "pending");
  const next = pending[0];
  if (!next) return null;

  return (
    <div className="mb-6 rounded-lg border border-accent/25 bg-accent/8 p-4">
      <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-accent uppercase">
        <Sparkles className="size-3.5" />
        Next milestone
      </div>
      <p className="mt-2 font-display text-lg font-bold">{next.label}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {next.location} · {next.time}
      </p>
    </div>
  );
}

export function TrackingResult({
  shipment,
  progress,
  showLiveSpeed,
}: {
  shipment: Shipment;
  progress: number;
  showLiveSpeed: boolean;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <div className="surface-card rounded-lg p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold">Shipment history</h2>
          <ModeBadge modeCode={shipment.modeCode} displayName={shipment.modeDisplayName} />
        </div>

        <NextMilestone shipment={shipment} />

        <ol className="space-y-5">
          {shipment.events.map((e, i) => {
            const isDelay = e.label.toLowerCase().includes("delay");
            return (
              <li
                key={`${e.label}-${i}`}
                className={`relative flex gap-4 pb-1 ${isDelay ? "rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 -mx-1" : ""}`}
              >
                {i !== shipment.events.length - 1 && (
                  <span className="absolute top-5 left-[7px] h-full w-px bg-border" />
                )}
                <span
                  className={`relative mt-1 size-4 shrink-0 rounded-full border-2 ${
                    isDelay
                      ? "border-amber-500 bg-amber-500"
                      : e.status === "done"
                        ? "border-success bg-success"
                        : e.status === "current"
                          ? "border-accent bg-accent ring-4 ring-accent/20"
                          : "border-border bg-card"
                  }`}
                />
                <div className={e.status === "pending" && !isDelay ? "opacity-60" : ""}>
                  <p className="flex items-center gap-2 text-sm font-semibold">
                    {isDelay && <AlertTriangle className="size-3.5 text-amber-600" />}
                    {e.label}
                    {e.status === "current" && e.time === "Live" && (
                      <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[0.65rem] font-bold text-accent uppercase">
                        Live
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {e.location} · {e.time}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="space-y-4">
        <div className="surface-card rounded-lg p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <Route className="size-4 text-accent" />
            <h2 className="font-display text-lg font-bold">Trip details</h2>
          </div>
          <dl className="mt-4">
            <DetailRow label="Shipping date" value={shipment.shippingDate} />
            <DetailRow label="Departed hub" value={shipment.departTime} />
            <DetailRow label="Est. distance" value={shipment.distanceLabel} />
            <DetailRow label="Travel time" value={shipment.travelTimeLabel} />
            <DetailRow label="Est. arrival" value={shipment.etaDetailed} />
            <DetailRow label="Trip progress" value={`${progress}% complete`} />
          </dl>
        </div>

        <div className="surface-card rounded-lg p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <Package className="size-4 text-accent" />
            <h2 className="font-display text-lg font-bold">Cargo & service</h2>
          </div>
          <dl className="mt-4">
            <DetailRow label="Gross weight" value={shipment.grossWeightLabel} />
            <DetailRow label="Parcels count" value={shipment.parcelsLabel} />
            <DetailRow label="Service tier" value={shipment.serviceTier} />
            <DetailRow
              label="Vehicle speed"
              value={
                showLiveSpeed && shipment.speedKmh != null ? (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-1.5 animate-pulse rounded-full bg-accent" />
                    {Math.round(shipment.speedKmh)} km/h
                  </span>
                ) : shipment.rawStatus === "booked" ? (
                  "Not departed"
                ) : shipment.rawStatus === "delivered" ? (
                  "—"
                ) : (
                  "—"
                )
              }
            />
          </dl>
        </div>

        <div className="rounded-lg border border-border bg-secondary/40 px-4 py-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <Clock className="size-3.5" />
            Live tracking
          </span>
          <p className="mt-1">
            Position updates continuously while your shipment is in transit.
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5">
            <Calendar className="size-3.5" />
            Last viewed just now
          </p>
        </div>
      </div>
    </div>
  );
}
