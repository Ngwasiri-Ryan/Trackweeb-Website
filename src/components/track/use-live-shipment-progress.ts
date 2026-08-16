import { useAnimatedRoutePosition } from "@/lib/route-motion";
import type { Shipment } from "@/lib/shipments";

/** Single RAF loop for live progress — shared by map panel and details. */
export function useLiveShipmentProgress(shipment: Shipment) {
  const motion = useAnimatedRoutePosition(shipment.motionInput ?? null);
  const progress = shipment.motionInput
    ? Math.round(motion.progress * 100)
    : shipment.progress;

  const showLiveSpeed =
    shipment.speedKmh != null &&
    !shipment.isDelayed &&
    shipment.rawStatus !== "booked" &&
    shipment.rawStatus !== "delivered";

  return { progress, motion, showLiveSpeed };
}
