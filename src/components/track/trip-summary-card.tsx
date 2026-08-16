import { Check, Copy, Gauge, MapPin, Package } from "lucide-react";
import { useState } from "react";
import type { Shipment } from "@/lib/shipments";
import { TrackingBarcode } from "@/components/track/tracking-barcode";

function StatusBadge({
  status,
  progress,
  isDelayed,
}: {
  status: string;
  progress: number;
  isDelayed: boolean;
}) {
  const delivered = progress === 100;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
        delivered
          ? "bg-success/15 text-success"
          : isDelayed
            ? "bg-amber-500/15 text-amber-700 dark:text-amber-400"
            : "bg-accent/15 text-accent"
      }`}
    >
      <span
        className={`size-2 rounded-full ${
          delivered ? "bg-success" : isDelayed ? "bg-amber-500" : "animate-pulse bg-accent"
        }`}
      />
      {status}
    </span>
  );
}

export function TripSummaryCard({
  shipment,
  progress,
  showLiveSpeed,
}: {
  shipment: Shipment;
  progress: number;
  showLiveSpeed: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    const url = `${window.location.origin}/track?code=${encodeURIComponent(shipment.code)}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="surface-card flex h-full flex-col rounded-lg p-6 lg:sticky lg:top-20">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[0.65rem] font-semibold tracking-widest text-muted-foreground uppercase">
            {shipment.carrier}
          </p>
          <p className="mt-1 truncate font-display text-xl font-extrabold tracking-tight">
            {shipment.code}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void copyLink()}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
          aria-label="Copy tracking link"
        >
          {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Share"}
        </button>
      </div>

      <div className="mt-4">
        <StatusBadge status={shipment.status} progress={progress} isDelayed={shipment.isDelayed} />
      </div>

      {shipment.isDelayed && (
        <div className="mt-4 rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-800 dark:text-amber-300">
          Shipment paused — revised arrival {shipment.etaDetailed}
        </div>
      )}

      <div className="mt-6">
        <p className="text-[0.65rem] font-semibold tracking-widest text-muted-foreground uppercase">
          Estimated arrival
        </p>
        <p className="mt-1 font-display text-2xl font-extrabold tracking-tight">
          {shipment.rawStatus === "delivered" ? "Delivered" : shipment.etaDetailed}
        </p>
        {shipment.rawStatus !== "delivered" && (
          <p className="mt-0.5 text-sm text-muted-foreground">{shipment.eta}</p>
        )}
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold">
          <span className="text-muted-foreground">Trip progress</span>
          <span className="text-accent">{progress}%</span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full transition-[width] duration-300"
            style={{ width: `${progress}%`, backgroundImage: "var(--gradient-accent)" }}
          />
        </div>
      </div>

      <div className="mt-6 space-y-2 text-sm">
        <div className="flex items-start gap-2 text-muted-foreground">
          <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
          <span>
            <span className="font-medium text-foreground">{shipment.origin}</span>
            <span className="mx-2 text-border">→</span>
            <span className="font-medium text-foreground">{shipment.destination}</span>
          </span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 border-t border-border pt-5">
        {showLiveSpeed && (
          <div className="col-span-2 flex items-center gap-2 rounded-md bg-accent/8 px-3 py-2.5">
            <Gauge className="size-4 text-accent" />
            <div>
              <p className="text-[0.6rem] font-semibold tracking-widest text-muted-foreground uppercase">
                Live speed
              </p>
              <p className="font-display text-lg font-bold">
                {Math.round(shipment.speedKmh!)} km/h
              </p>
            </div>
            <span className="ml-auto size-2 animate-pulse rounded-full bg-accent" />
          </div>
        )}
        <div>
          <p className="text-[0.6rem] font-semibold tracking-widest text-muted-foreground uppercase">
            Distance
          </p>
          <p className="mt-0.5 font-semibold">{shipment.distanceLabel}</p>
        </div>
        <div>
          <p className="text-[0.6rem] font-semibold tracking-widest text-muted-foreground uppercase">
            Travel time
          </p>
          <p className="mt-0.5 font-semibold">{shipment.travelTimeLabel}</p>
        </div>
        <div>
          <p className="text-[0.6rem] font-semibold tracking-widest text-muted-foreground uppercase">
            Weight
          </p>
          <p className="mt-0.5 inline-flex items-center gap-1 font-semibold">
            <Package className="size-3.5 text-muted-foreground" />
            {shipment.grossWeightLabel}
          </p>
        </div>
        <div>
          <p className="text-[0.6rem] font-semibold tracking-widest text-muted-foreground uppercase">
            Parcels
          </p>
          <p className="mt-0.5 font-semibold">{shipment.parcelsLabel}</p>
        </div>
      </div>

      <TrackingBarcode trackingCode={shipment.code} />

      {(shipment.senderName !== "—" || shipment.receiverName !== "—") && (
        <div className="mt-auto border-t border-border pt-4 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{shipment.senderName}</span>
          {" → "}
          <span className="font-medium text-foreground">{shipment.receiverName}</span>
        </div>
      )}
    </div>
  );
}
