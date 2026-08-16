import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import type { Shipment } from "@/lib/shipments";
import { MapLiveOverlay } from "@/components/track/map-live-overlay";
import { TripSummaryCard } from "@/components/track/trip-summary-card";

const LiveMap = lazy(() => import("@/components/live-map"));

export function TrackMapPanel({
  shipment,
  progress,
  showLiveSpeed,
}: {
  shipment: Shipment;
  progress: number;
  showLiveSpeed: boolean;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_360px]">
      <div className="surface-card relative min-h-[min(40vh,320px)] overflow-hidden rounded-lg sm:min-h-[380px] lg:min-h-[480px]">
        <ClientOnly
          fallback={
            <div className="flex h-full min-h-[320px] items-center justify-center bg-secondary text-sm text-muted-foreground">
              Loading live map…
            </div>
          }
        >
          <Suspense
            fallback={
              <div className="flex h-full min-h-[320px] items-center justify-center bg-secondary text-sm text-muted-foreground">
                Loading live map…
              </div>
            }
          >
            <div className="absolute inset-0">
              <LiveMap shipment={shipment} />
            </div>
          </Suspense>
        </ClientOnly>
        <MapLiveOverlay shipment={shipment} showLiveSpeed={showLiveSpeed} />
      </div>

      <TripSummaryCard shipment={shipment} progress={progress} showLiveSpeed={showLiveSpeed} />
    </div>
  );
}
