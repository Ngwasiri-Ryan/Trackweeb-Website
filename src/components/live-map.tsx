import { Map, Marker, Polyline, useMap } from "@vis.gl/react-google-maps";
import { useEffect, useMemo } from "react";
import type { Shipment } from "@/lib/shipments";
import {
  type RouteMotionInput,
  useAnimatedRoutePosition,
} from "@/lib/route-motion";
import { GoogleMapsShell } from "@/components/maps/google-maps-shell";

const CURRENT_COLOR = "#e2601a";
const DELAYED_COLOR = "#d97706";

const MODE_ROUTE_STYLE: Record<
  string,
  { strokeColor: string; strokeWeight: number; dashed: boolean }
> = {
  road: { strokeColor: "#0d9488", strokeWeight: 4, dashed: false },
  rail: { strokeColor: "#5b21b6", strokeWeight: 4, dashed: false },
  air: { strokeColor: "#2563eb", strokeWeight: 3, dashed: true },
  sea: { strokeColor: "#0369a1", strokeWeight: 3, dashed: true },
};

const DASH_ICONS = [
  {
    icon: {
      path: "M 0,-1 0,1",
      strokeOpacity: 1,
      scale: 3,
    },
    offset: "0",
    repeat: "16px",
  },
];

function FitBounds({ points }: { points: google.maps.LatLngLiteral[] }) {
  const map = useMap();
  useEffect(() => {
    if (!map || points.length === 0) return;
    const bounds = new google.maps.LatLngBounds();
    points.forEach((p) => bounds.extend(p));
    map.fitBounds(bounds, 48);
  }, [map, points]);
  return null;
}

function AnimatedDot({
  motionInput,
  label,
  isDelayed,
}: {
  motionInput: RouteMotionInput;
  label: string;
  isDelayed: boolean;
}) {
  const { position } = useAnimatedRoutePosition(motionInput);
  const dotColor = isDelayed ? DELAYED_COLOR : CURRENT_COLOR;

  return (
    <>
      <Marker
        position={position}
        zIndex={999}
        icon={{
          path: 0,
          scale: 18,
          fillColor: dotColor,
          fillOpacity: isDelayed ? 0.28 : 0.18,
          strokeWeight: 0,
        }}
      />
      <Marker
        position={position}
        title={label}
        zIndex={1000}
        icon={{
          path: 0,
          scale: 10,
          fillColor: dotColor,
          fillOpacity: 1,
          strokeColor: "#ffffff",
          strokeWeight: 2,
        }}
      />
    </>
  );
}

export default function LiveMap({ shipment }: { shipment: Shipment }) {
  const routePath = useMemo(
    () =>
      shipment.routePoints && shipment.routePoints.length > 0
        ? shipment.routePoints
        : shipment.events.map((e) => ({ lat: e.lat, lng: e.lng })),
    [shipment.routePoints, shipment.events],
  );

  const routeStyle = MODE_ROUTE_STYLE[shipment.modeCode] ?? MODE_ROUTE_STYLE.road!;

  const staticCurrent = useMemo(() => {
    if (shipment.currentPosition) {
      return {
        lat: shipment.currentPosition.lat,
        lng: shipment.currentPosition.lng,
        title: shipment.currentPosition.label ?? shipment.status,
      };
    }
    const event =
      shipment.events.find((e) => e.status === "current") ??
      shipment.events[shipment.events.length - 1]!;
    return { lat: event.lat, lng: event.lng, title: event.label };
  }, [shipment.currentPosition, shipment.events, shipment.status]);

  const fitPoints = useMemo(
    () => [...routePath, { lat: staticCurrent.lat, lng: staticCurrent.lng }],
    [routePath, staticCurrent.lat, staticCurrent.lng],
  );

  const useAnimation =
    shipment.motionInput != null && routePath.length >= 2 && shipment.rawStatus !== "delivered";

  return (
    <GoogleMapsShell height="100%" className="h-full min-h-[320px]">
      <Map
        defaultCenter={{ lat: staticCurrent.lat, lng: staticCurrent.lng }}
        defaultZoom={6}
        gestureHandling="greedy"
        mapTypeId="roadmap"
        style={{ width: "100%", height: "100%" }}
        disableDefaultUI={false}
        zoomControl
      >
        <FitBounds points={fitPoints} />
        <Polyline
          path={routePath}
          strokeColor={routeStyle.strokeColor}
          strokeWeight={routeStyle.strokeWeight}
          strokeOpacity={0.9}
          icons={routeStyle.dashed ? DASH_ICONS : undefined}
        />
        <Marker
          position={{ lat: routePath[0]?.lat ?? staticCurrent.lat, lng: routePath[0]?.lng ?? staticCurrent.lng }}
          title={`Origin · ${shipment.origin}`}
        />
        <Marker
          position={{
            lat: routePath.at(-1)?.lat ?? staticCurrent.lat,
            lng: routePath.at(-1)?.lng ?? staticCurrent.lng,
          }}
          title={`Destination · ${shipment.destination}`}
        />
        {useAnimation && shipment.motionInput ? (
          <AnimatedDot
            motionInput={shipment.motionInput}
            label={staticCurrent.title}
            isDelayed={shipment.isDelayed}
          />
        ) : (
          <Marker
            position={{ lat: staticCurrent.lat, lng: staticCurrent.lng }}
            title={staticCurrent.title}
            icon={{
              path: 0,
              scale: 10,
              fillColor: shipment.isDelayed ? DELAYED_COLOR : CURRENT_COLOR,
              fillOpacity: 1,
              strokeColor: "#ffffff",
              strokeWeight: 2,
            }}
          />
        )}
      </Map>
    </GoogleMapsShell>
  );
}
