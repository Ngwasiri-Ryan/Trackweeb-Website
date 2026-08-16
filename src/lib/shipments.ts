import type { RouteMotionInput } from "@/lib/route-motion";
import { brand } from "@/lib/brand";

export type EventStatus = "done" | "current" | "pending";

export type TrackingEvent = {
  label: string;
  location: string;
  time: string;
  status: EventStatus;
  lat: number;
  lng: number;
};

export type Shipment = {
  code: string;
  carrier: string;
  service: string;
  status: string;
  progress: number;
  origin: string;
  destination: string;
  eta: string;
  weight: string;
  pieces: number;
  events: TrackingEvent[];
  /** Real route polyline from API (optional — improves map accuracy). */
  routePoints?: { lat: number; lng: number }[];
  currentPosition?: { lat: number; lng: number; label?: string | null };
  /** Raw API status for route motion. */
  rawStatus: string;
  isDelayed: boolean;
  shippingDate: string;
  departTime: string;
  distanceLabel: string;
  travelTimeLabel: string;
  etaDetailed: string;
  speedKmh: number | null;
  grossWeightLabel: string;
  parcelsLabel: string;
  serviceTier: string;
  modeCode: string;
  modeDisplayName: string;
  currentLocationText: string | null;
  senderName: string;
  receiverName: string;
  motionInput?: RouteMotionInput;
};

/** @deprecated Demo-only — public track page uses the live API. */
const demoExtras = {
  rawStatus: "in_transit",
  isDelayed: false,
  shippingDate: "—",
  departTime: "—",
  distanceLabel: "—",
  travelTimeLabel: "—",
  etaDetailed: "—",
  speedKmh: null,
  grossWeightLabel: "—",
  parcelsLabel: "1 unit",
  serviceTier: "Standard",
  modeCode: "road",
  modeDisplayName: "Road Freight",
  currentLocationText: null,
  senderName: "—",
  receiverName: "—",
} as const;

export const shipments: Shipment[] = [
  {
    ...demoExtras,
    code: "TRK-4471-8820",
    carrier: `${brand.name} Express`,
    service: "Air Priority",
    status: "Out for delivery",
    progress: 82,
    origin: "Rotterdam, NL",
    destination: "Lisbon, PT",
    eta: "Today, 18:40",
    weight: "4.2 kg",
    pieces: 1,
    events: [
      { label: "Label created", location: "Rotterdam, NL", time: "Mon 09:12", status: "done", lat: 51.9244, lng: 4.4777 },
      { label: "Picked up", location: "Rotterdam hub", time: "Mon 14:05", status: "done", lat: 51.9500, lng: 4.1400 },
      { label: "Departed facility", location: "Amsterdam AMS", time: "Tue 02:31", status: "done", lat: 52.3105, lng: 4.7683 },
      { label: "Customs cleared", location: "Lisbon LIS", time: "Wed 07:48", status: "done", lat: 38.7742, lng: -9.1342 },
      { label: "Out for delivery", location: "Lisbon, Alvalade", time: "Today 08:15", status: "current", lat: 38.7508, lng: -9.1430 },
      { label: "Delivered", location: "Lisbon, PT", time: "Expected 18:40", status: "pending", lat: 38.7223, lng: -9.1393 },
    ],
  },
  {
    ...demoExtras,
    code: "TRK-9032-1174",
    carrier: `${brand.name} Ground`,
    service: "Standard",
    status: "In transit",
    progress: 47,
    origin: "Chicago, US",
    destination: "Austin, US",
    eta: "Fri, 12:00",
    weight: "11.8 kg",
    pieces: 3,
    events: [
      { label: "Label created", location: "Chicago, US", time: "Tue 16:40", status: "done", lat: 41.8781, lng: -87.6298 },
      { label: "Picked up", location: "Chicago hub", time: "Tue 21:02", status: "done", lat: 41.7606, lng: -87.7539 },
      { label: "In transit", location: "Oklahoma City, US", time: "Thu 05:20", status: "current", lat: 35.4676, lng: -97.5164 },
      { label: "Arriving at facility", location: "Austin, US", time: "Expected Fri 07:10", status: "pending", lat: 30.3200, lng: -97.7000 },
      { label: "Delivered", location: "Austin, US", time: "Expected Fri 12:00", status: "pending", lat: 30.2672, lng: -97.7431 },
    ],
  },
  {
    ...demoExtras,
    rawStatus: "delivered",
    code: "TRK-2288-5510",
    carrier: `${brand.name} Freight`,
    service: "Sea LCL",
    status: "Delivered",
    progress: 100,
    origin: "Shenzhen, CN",
    destination: "Hamburg, DE",
    eta: "Delivered Mon, 11:24",
    weight: "312 kg",
    pieces: 8,
    events: [
      { label: "Booked", location: "Shenzhen, CN", time: "Mar 02", status: "done", lat: 22.5431, lng: 114.0579 },
      { label: "Vessel departed", location: "Yantian port", time: "Mar 05", status: "done", lat: 22.5800, lng: 114.2700 },
      { label: "Vessel arrived", location: "Hamburg port", time: "Apr 08", status: "done", lat: 53.5310, lng: 9.9330 },
      { label: "Customs cleared", location: "Hamburg, DE", time: "Apr 10", status: "done", lat: 53.5511, lng: 9.9937 },
      { label: "Delivered", location: "Hamburg, DE", time: "Mon 11:24", status: "done", lat: 53.5586, lng: 10.0100 },
    ],
  },
];

export const findShipment = (query: string) =>
  shipments.find(
    (s) => s.code.toLowerCase().replace(/[^a-z0-9]/g, "") === query.toLowerCase().replace(/[^a-z0-9]/g, ""),
  );
