import { format, isToday, isTomorrow, parseISO } from "date-fns";
import { brand } from "@/lib/brand";
import type { PublicTrackResponse, PublicTrackTimelineEvent } from "@/lib/api/public-track";
import { formatDateTime, formatDurationFromHours } from "@/lib/format";
import {
  ROUTE_VISUAL_PROGRESS_PER_SEC,
  type RouteMotionInput,
} from "@/lib/route-motion";
import type { EventStatus, Shipment, TrackingEvent } from "@/lib/shipments";

const SERVICE_LABELS: Record<string, string> = {
  standard: "Standard",
  express: "Express",
  economy: "Economy",
  priority: "Priority",
};

function formatEta(iso: string): string {
  const date = parseISO(iso);
  const time = format(date, "HH:mm");
  if (isToday(date)) return `Today, ${time}`;
  if (isTomorrow(date)) return `Tomorrow, ${time}`;
  return format(date, "EEE, HH:mm");
}

function formatEventTime(iso: string): string {
  const date = parseISO(iso);
  if (isToday(date)) return `Today ${format(date, "HH:mm")}`;
  if (isTomorrow(date)) return `Tomorrow ${format(date, "HH:mm")}`;
  return format(date, "EEE HH:mm");
}

function formatWeight(kg: number | null): string {
  if (kg == null || kg <= 0) return "—";
  return kg >= 1000 ? `${(kg / 1000).toFixed(1)} t` : `${kg} kg`;
}

function formatService(serviceType: string | null, modeName: string): string {
  if (serviceType) {
    return SERVICE_LABELS[serviceType] ?? serviceType;
  }
  return modeName;
}

function formatServiceTier(serviceType: string | null, modeName: string): string {
  return formatService(serviceType, modeName);
}

function formatDistance(km: number | null | undefined): string {
  if (km == null || km <= 0) return "—";
  return `${km.toFixed(2)} km`;
}

function formatParcels(count: number | null): string {
  const n = count ?? 1;
  return `${n} unit${n === 1 ? "" : "s"}`;
}

function statusLabel(data: PublicTrackResponse): string {
  if (data.is_delayed) return "Delayed";
  if (data.status === "delivered") return "Delivered";
  if (data.status === "arrived") return "Arrived";
  if (data.status === "in_transit") return "In transit";
  if (data.status === "departed") return "Departed";
  if (data.status === "booked") return "Booked";
  return data.status_display;
}

function eventCoords(
  event: PublicTrackTimelineEvent,
  data: PublicTrackResponse,
  index: number,
  total: number,
): { lat: number; lng: number } {
  if (event.location_lat != null && event.location_lng != null) {
    return { lat: event.location_lat, lng: event.location_lng };
  }
  if (index === 0) {
    return { lat: data.map.origin.lat, lng: data.map.origin.lng };
  }
  if (index === total - 1 && data.status === "delivered") {
    return { lat: data.map.destination.lat, lng: data.map.destination.lng };
  }
  return {
    lat: data.map.simulated_position.lat,
    lng: data.map.simulated_position.lng,
  };
}

function mapTimeline(data: PublicTrackResponse): TrackingEvent[] {
  const sorted = [...data.timeline].sort(
    (a, b) => new Date(a.event_time).getTime() - new Date(b.event_time).getTime(),
  );

  const events: TrackingEvent[] = sorted.map((event, index) => {
    const isLast = index === sorted.length - 1;
    const isDelivered = data.status === "delivered";
    let status: EventStatus = "done";
    if (isLast && !isDelivered) status = "current";
    if (isLast && isDelivered) status = "done";
    if (event.is_delay_event && isLast && !isDelivered) status = "current";

    const coords = eventCoords(event, data, index, sorted.length);
    const label =
      event.description ??
      (event.is_delay_event ? "Delay recorded" : event.status_code.replace(/_/g, " "));

    return {
      label: label.charAt(0).toUpperCase() + label.slice(1),
      location: event.location_text ?? data.origin,
      time: formatEventTime(event.event_time),
      status,
      lat: coords.lat,
      lng: coords.lng,
    };
  });

  if (events.length === 0) {
    events.push({
      label: "Shipment booked",
      location: data.origin,
      time: formatEventTime(data.depart_time),
      status: data.status === "booked" ? "current" : "done",
      lat: data.map.origin.lat,
      lng: data.map.origin.lng,
    });
  }

  if (data.status !== "delivered" && data.status !== "booked") {
    const hasCurrent = events.some((e) => e.status === "current");
    if (!hasCurrent) {
      events.push({
        label: data.current_location_text ?? "In transit",
        location: data.current_location_text ?? data.origin,
        time: "Live",
        status: "current",
        lat: data.map.simulated_position.lat,
        lng: data.map.simulated_position.lng,
      });
    }
  }

  if (data.status !== "delivered") {
    events.push({
      label: "Estimated delivery",
      location: data.destination,
      time: formatEta(data.estimated_arrival),
      status: "pending",
      lat: data.map.destination.lat,
      lng: data.map.destination.lng,
    });
  }

  return events;
}

function buildMotionInput(
  data: PublicTrackResponse,
  routePoints: { lat: number; lng: number }[],
  viewStartTime: number,
): RouteMotionInput | undefined {
  if (routePoints.length < 2) return undefined;

  const motion = data.map.motion;
  const delayed =
    data.is_delayed ||
    motion?.is_delayed ||
    motion?.position_source === "delayed";
  const progressPct = data.progress_percent ?? data.map.progress_percent ?? 0;
  const speedKmh =
    data.speed_kmh ??
    motion?.speed_kmh ??
    80;

  const activeStatus =
    data.status === "in_transit" || data.status === "departed" || data.status === "arrived";

  return {
    geopath: routePoints,
    departTime: data.depart_time,
    speedKmh,
    status: data.status,
    isMoving: !delayed && activeStatus,
    isDelayed: delayed,
    pausedProgress: delayed ? progressPct / 100 : null,
    positionSource: delayed
      ? "delayed"
      : (motion?.position_source ?? "simulated"),
    manualPosition:
      motion?.position_source === "manual"
        ? {
            lat: data.map.simulated_position.lat,
            lng: data.map.simulated_position.lng,
          }
        : null,
    viewStartTime,
    visualProgressPerSec:
      delayed || motion?.position_source === "manual"
        ? 0
        : ROUTE_VISUAL_PROGRESS_PER_SEC,
  };
}

export function mapPublicTrackToShipment(
  data: PublicTrackResponse,
  viewStartTime = Date.now(),
): Shipment {
  const routePoints =
    data.map.polyline.length > 0
      ? data.map.polyline.map(([lat, lng]) => ({ lat, lng }))
      : [
          { lat: data.map.origin.lat, lng: data.map.origin.lng },
          { lat: data.map.destination.lat, lng: data.map.destination.lng },
        ];

  const distanceKm = data.distance_km ?? data.map.distance_km ?? null;
  const speedKmh = data.speed_kmh ?? data.map.motion?.speed_kmh ?? null;
  const travelHours =
    distanceKm != null && speedKmh != null && speedKmh > 0
      ? distanceKm / speedKmh
      : data.map.motion?.remaining_hours ?? null;

  const progress = Math.round(data.progress_percent ?? data.map.progress_percent ?? 0);
  const serviceTier = formatServiceTier(data.service_type, data.mode.display_name);

  return {
    code: data.tracking_code,
    carrier: brand.carrierLabel(data.mode.display_name),
    service: serviceTier,
    status: statusLabel(data),
    progress,
    origin: data.origin,
    destination: data.destination,
    eta: data.status === "delivered" ? "Delivered" : formatEta(data.estimated_arrival),
    weight: formatWeight(data.weight_kg),
    pieces: data.parcel_quantity ?? 1,
    events: mapTimeline(data),
    routePoints,
    currentPosition: {
      lat: data.map.simulated_position.lat,
      lng: data.map.simulated_position.lng,
      label: data.map.simulated_position.label,
    },
    rawStatus: data.status,
    isDelayed: data.is_delayed,
    shippingDate: formatDateTime(data.shipping_date ?? data.depart_time),
    departTime: formatDateTime(data.depart_time),
    distanceLabel: formatDistance(distanceKm),
    travelTimeLabel: formatDurationFromHours(travelHours),
    etaDetailed: formatDateTime(data.estimated_arrival),
    speedKmh,
    grossWeightLabel:
      data.weight_kg != null && data.weight_kg > 0 ? `${data.weight_kg} kg` : "—",
    parcelsLabel: formatParcels(data.parcel_quantity),
    serviceTier,
    modeCode: data.mode.code,
    modeDisplayName: data.mode.display_name,
    currentLocationText: data.current_location_text,
    senderName: data.sender_name,
    receiverName: data.receiver_name,
    motionInput: buildMotionInput(data, routePoints, viewStartTime),
  };
}
