import type { Shipment } from "@/lib/shipments";
import { TrackMapPanel } from "@/components/track/track-map-panel";
import { useLiveShipmentProgress } from "@/components/track/use-live-shipment-progress";
import { TrackingResult } from "@/components/tracking-result";

export function ShipmentTrackView({ shipment }: { shipment: Shipment }) {
  const { progress, showLiveSpeed } = useLiveShipmentProgress(shipment);

  return (
    <div className="space-y-8">
      <TrackMapPanel shipment={shipment} progress={progress} showLiveSpeed={showLiveSpeed} />
      <TrackingResult shipment={shipment} progress={progress} showLiveSpeed={showLiveSpeed} />
    </div>
  );
}
