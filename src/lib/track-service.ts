import { PublicTrackError } from "@/lib/api/client";

export function normalizeTrackingCode(input: string): string {
  const trimmed = input.trim().toUpperCase();
  const regex = /^TRK-\d{4}-[RASL]-\d{6}$/;
  if (regex.test(trimmed)) return trimmed;
  const compact = trimmed.replace(/[^A-Z0-9]/g, "");
  const match = compact.match(/^TRK(\d{4})([RASL])(\d{6})$/);
  if (match) return `TRK-${match[1]}-${match[2]}-${match[3]}`;
  return trimmed;
}

export type LatLng = [number, number];

export function extractPolylinePoints(routePolyline: unknown): LatLng[] {
  if (!routePolyline || typeof routePolyline !== "object") return [];
  const data = routePolyline as { points?: LatLng[] };
  return Array.isArray(data.points) ? data.points : [];
}

function extractPolylineSource(routePolyline: unknown): string | undefined {
  if (!routePolyline || typeof routePolyline !== "object") return undefined;
  const source = (routePolyline as { source?: unknown }).source;
  return typeof source === "string" ? source : undefined;
}

function num(v: unknown): number | null {
  if (v === null || v === undefined) return null;
  return Number(v);
}

function hoursUntilEta(eta: Date, now = new Date()): number {
  return Math.max(0, (eta.getTime() - now.getTime()) / 3_600_000);
}

function headingDegrees(a: LatLng, b: LatLng): number {
  const dLng = ((b[1] - a[1]) * Math.PI) / 180;
  const lat1 = (a[0] * Math.PI) / 180;
  const lat2 = (b[0] * Math.PI) / 180;
  const y = Math.sin(dLng) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

function effectiveDepartTime(departTime: Date, status: string, now = new Date()): Date {
  const active = status === "departed" || status === "in_transit" || status === "arrived";
  if (active && departTime.getTime() > now.getTime()) return now;
  return departTime;
}

function haversineKm(a: LatLng, b: LatLng): number {
  const R = 6371;
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLng = ((b[1] - a[1]) * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a[0] * Math.PI) / 180) * Math.cos((b[0] * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

function polylineDistanceKm(points: LatLng[]): number {
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) total += haversineKm(points[i], points[i + 1]);
  return total;
}

function positionOnPolyline(points: LatLng[], progress: number): LatLng {
  const p = Math.max(0, Math.min(1, progress));
  if (points.length === 0) return [0, 0];
  if (p === 0) return points[0];
  if (p === 1) return points[points.length - 1];
  const segmentLengths = points.slice(0, -1).map((pt, i) => haversineKm(pt, points[i + 1]));
  const total = segmentLengths.reduce((a, b) => a + b, 0);
  if (total === 0) return points[0];
  const target = total * p;
  let walked = 0;
  for (let i = 0; i < segmentLengths.length; i++) {
    if (walked + segmentLengths[i] >= target) {
      const t = (target - walked) / segmentLengths[i];
      return [points[i][0] + (points[i + 1][0] - points[i][0]) * t, points[i][1] + (points[i + 1][1] - points[i][1]) * t];
    }
    walked += segmentLengths[i];
  }
  return points[points.length - 1];
}

function speedBasedProgress(
  departTime: Date,
  speedKmh: number,
  totalDistanceKm: number,
  now = new Date(),
  status?: string,
  pause?: { isDelayed: boolean; pausedProgress: number | null; pauseTotalMs: number },
): number {
  if (pause?.isDelayed && pause.pausedProgress != null) return Math.max(0, Math.min(1, pause.pausedProgress));
  if (totalDistanceKm <= 0 || speedKmh <= 0) return 0;
  const depart = status ? effectiveDepartTime(departTime, status, now) : departTime;
  const elapsedMs = Math.max(0, now.getTime() - depart.getTime() - (pause?.pauseTotalMs ?? 0));
  return Math.max(0, Math.min(1, speedKmh * (elapsedMs / 3_600_000) / totalDistanceKm));
}

function resolvePosition(
  shipment: Record<string, unknown>,
  points: LatLng[],
  progress: number,
): { lat: number; lng: number; label: string | null } {
  const status = String(shipment.status);
  const isDelayed = Boolean(shipment.is_delayed);
  const currentLocationText =
    shipment.current_location_text != null ? String(shipment.current_location_text) : null;

  if (status === "delivered") {
    return {
      lat: num(shipment.dest_lat) ?? points.at(-1)?.[0] ?? 0,
      lng: num(shipment.dest_lng) ?? points.at(-1)?.[1] ?? 0,
      label: String(shipment.destination),
    };
  }

  if (status === "booked") {
    return {
      lat: num(shipment.origin_lat) ?? points[0]?.[0] ?? 0,
      lng: num(shipment.origin_lng) ?? points[0]?.[1] ?? 0,
      label: String(shipment.origin),
    };
  }

  if (
    Boolean(shipment.use_manual_position) &&
    !isDelayed &&
    shipment.current_location_lat != null &&
    shipment.current_location_lng != null
  ) {
    return {
      lat: num(shipment.current_location_lat)!,
      lng: num(shipment.current_location_lng)!,
      label: currentLocationText,
    };
  }

  if (points.length >= 2) {
    const [lat, lng] = positionOnPolyline(points, progress);
    const label = isDelayed
      ? (currentLocationText ?? "Delayed — holding position")
      : (currentLocationText ?? "In transit");
    return { lat, lng, label };
  }

  return {
    lat: num(shipment.origin_lat) ?? 0,
    lng: num(shipment.origin_lng) ?? 0,
    label: currentLocationText,
  };
}

function buildMotion(
  shipment: Record<string, unknown>,
  mode: Record<string, unknown>,
  points: LatLng[],
  progress: number,
  simulated: { lat: number; lng: number },
  eta: Date,
) {
  const status = String(shipment.status);
  const isDelayed = Boolean(shipment.is_delayed);
  const useManual = Boolean(shipment.use_manual_position);
  const speed = num(shipment.speed_kmh) ?? num(mode.default_speed_kmh) ?? 80;
  const isMoving =
    !isDelayed &&
    status !== "delivered" &&
    status !== "booked" &&
    progress < 1 &&
    !useManual;

  let heading: number | null = null;
  if (points.length >= 2 && isMoving) {
    const idx = Math.min(points.length - 2, Math.floor(progress * (points.length - 1)));
    heading = headingDegrees(points[idx], points[idx + 1]);
  }

  const remainingHours = progress < 1 ? hoursUntilEta(eta) : 0;

  return {
    is_moving: isMoving,
    is_delayed: isDelayed,
    heading_degrees: heading,
    speed_kmh: speed,
    poll_interval_seconds: 30,
    position_source: (isDelayed ? "delayed" : useManual ? "manual" : "simulated") as
      | "simulated"
      | "manual"
      | "delayed",
    remaining_hours: remainingHours > 0 ? Math.round(remainingHours * 100) / 100 : null,
  };
}

function buildLiveView(shipment: Record<string, unknown>, mode: Record<string, unknown>) {
  const points = extractPolylinePoints(shipment.route_polyline);
  const polylineSource = extractPolylineSource(shipment.route_polyline);
  const status = String(shipment.status);
  const eta = new Date(String(shipment.manual_override_eta ?? shipment.system_calculated_eta));
  const speed = num(shipment.speed_kmh) ?? num(mode.default_speed_kmh) ?? 80;
  const progress =
    points.length >= 2
      ? speedBasedProgress(
          new Date(String(shipment.depart_time)),
          speed,
          polylineDistanceKm(points),
          new Date(),
          status,
          {
            isDelayed: Boolean(shipment.is_delayed),
            pausedProgress: num(shipment.delay_paused_progress),
            pauseTotalMs: Number(shipment.delay_pause_total_ms ?? 0),
          },
        )
      : 0;
  const progressPct = Math.round(progress * 100);

  const originLat = num(shipment.origin_lat) ?? points[0]?.[0] ?? 0;
  const originLng = num(shipment.origin_lng) ?? points[0]?.[1] ?? 0;
  const destLat = num(shipment.dest_lat) ?? points.at(-1)?.[0] ?? 0;
  const destLng = num(shipment.dest_lng) ?? points.at(-1)?.[1] ?? 0;
  const polyline =
    points.length > 0 ? points : ([[originLat, originLng], [destLat, destLng]] as LatLng[]);

  const simulated = resolvePosition(shipment, points, progress);
  const motion = buildMotion(shipment, mode, points, progress, simulated, eta);
  const distanceKm = num(shipment.distance_km) ?? (points.length >= 2 ? polylineDistanceKm(points) : null);

  return {
    progress_percent: progressPct,
    map: {
      provider: "google_maps" as const,
      origin: {
        lat: originLat,
        lng: originLng,
        label: String(shipment.origin),
        marker: "origin" as const,
      },
      destination: {
        lat: destLat,
        lng: destLng,
        label: String(shipment.destination),
        marker: "destination" as const,
      },
      polyline,
      polyline_source: polylineSource,
      distance_km: distanceKm,
      simulated_position: simulated,
      progress_percent: progressPct,
      motion,
    },
    estimated_arrival: eta.toISOString(),
  };
}

const STATUS_DISPLAY: Record<string, string> = {
  booked: "Booked",
  departed: "Departed",
  in_transit: "In Transit",
  arrived: "Arrived",
  delivered: "Delivered",
};

export type PublicTrackResponse = {
  tracking_code: string;
  status: string;
  status_display: string;
  is_delayed: boolean;
  sender_name: string;
  receiver_name: string;
  origin: string;
  destination: string;
  depart_time: string;
  shipping_date: string | null;
  estimated_arrival: string;
  weight_kg: number | null;
  parcel_quantity: number | null;
  service_type: string | null;
  speed_kmh: number | null;
  distance_km: number | null;
  progress_percent: number;
  current_location_text: string | null;
  mode: {
    code: string;
    display_name: string;
    icon: string;
  };
  map: {
    provider?: "google_maps";
    origin: { lat: number; lng: number; label: string; marker?: "origin" };
    destination: { lat: number; lng: number; label: string; marker?: "destination" };
    simulated_position: { lat: number; lng: number; label: string | null };
    polyline: [number, number][];
    polyline_source?: string;
    progress_percent?: number;
    distance_km?: number | null;
    motion?: {
      is_moving?: boolean;
      is_delayed?: boolean;
      heading_degrees?: number | null;
      position_source?: "simulated" | "manual" | "delayed";
      remaining_hours?: number | null;
      speed_kmh?: number | null;
      poll_interval_seconds?: number;
    };
  };
  timeline: Array<{
    status_code: string;
    location_text: string | null;
    location_lat: number | null;
    location_lng: number | null;
    description: string | null;
    is_delay_event: boolean;
    event_time: string;
  }>;
  cached_until?: string;
};

export async function fetchPublicTrack(trackingCode: string): Promise<PublicTrackResponse> {
  const { supabase } = await import("./supabase");
  const code = normalizeTrackingCode(trackingCode);

  const { data: shipment, error } = await supabase
    .from("shipments")
    .select("*, modes(*)")
    .ilike("tracking_code", code)
    .eq("is_archived", false)
    .maybeSingle();

  if (error) throw new PublicTrackError(error.message, 500);
  if (!shipment) throw new PublicTrackError("Shipment not found", 404);

  const { data: timeline, error: tErr } = await supabase
    .from("timeline_events")
    .select("*")
    .eq("shipment_id", shipment.id)
    .order("event_time", { ascending: false });

  if (tErr) throw new PublicTrackError(tErr.message, 500);

  const mode = shipment.modes as Record<string, unknown>;
  const live = buildLiveView(shipment as Record<string, unknown>, mode);
  const resolvedSpeed = num(shipment.speed_kmh) ?? num(mode.default_speed_kmh);

  return {
    tracking_code: shipment.tracking_code,
    status: shipment.status,
    status_display: STATUS_DISPLAY[shipment.status] ?? shipment.status,
    is_delayed: shipment.is_delayed,
    sender_name: shipment.sender_name,
    receiver_name: shipment.receiver_name,
    origin: shipment.origin,
    destination: shipment.destination,
    depart_time: shipment.depart_time,
    shipping_date: shipment.shipping_date,
    estimated_arrival: live.estimated_arrival,
    weight_kg: shipment.weight_kg,
    parcel_quantity: shipment.parcel_quantity,
    service_type: shipment.service_type,
    speed_kmh: resolvedSpeed,
    distance_km: live.map.distance_km ?? num(shipment.distance_km),
    progress_percent: live.progress_percent,
    current_location_text: live.map.simulated_position.label ?? shipment.current_location_text,
    mode: {
      code: String(mode.code),
      display_name: String(mode.display_name),
      icon: String(mode.icon ?? ""),
    },
    map: live.map,
    timeline: (timeline ?? []).map((e) => ({
      status_code: e.status_code,
      location_text: e.location_text,
      location_lat: e.location_lat,
      location_lng: e.location_lng,
      description: e.description,
      is_delay_event: e.is_delay_event,
      event_time: e.event_time,
    })),
    cached_until: new Date(Date.now() + 60_000).toISOString(),
  };
}

export const SAMPLE_TRACKING_CODES = [
  "RYAN-EU-DEMO-001",
  "RYAN-RAIL-DEMO-001",
  "RYAN-AIR-DEMO-001",
  "TRK-2026-S-000001",
] as const;

export async function submitContactForm(input: {
  name: string;
  email: string;
  phone?: string;
  origin: string;
  destination: string;
  details: string;
  company?: string;
}) {
  const { supabase } = await import("./supabase");
  const message = [
    input.company && `Company: ${input.company}`,
    `Origin: ${input.origin}`,
    `Destination: ${input.destination}`,
    input.details,
  ].filter(Boolean).join("\n");

  const { error } = await supabase.from("contact_messages").insert({
    name: input.name,
    email: input.email,
    phone: input.phone,
    message,
  });

  if (error) throw new Error(error.message);

  const { sendContactInquiryEmail } = await import("./notifications");
  const email = await sendContactInquiryEmail({
    name: input.name,
    email: input.email,
    phone: input.phone,
    company: input.company,
    origin: input.origin,
    destination: input.destination,
    details: input.details,
  });

  if (!email.sent && email.error) {
    console.warn("Contact email not sent:", email.error);
  }

  return { message: "Thanks — your request has been received. We'll reply soon." };
}
