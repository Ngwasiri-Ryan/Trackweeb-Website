import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { brand, pageTitle } from "@/lib/brand";
import type { Shipment } from "@/lib/shipments";
import { PublicTrackError } from "@/lib/api/client";
import { fetchPublicTrack } from "@/lib/api/public-track";
import { mapPublicTrackToShipment } from "@/lib/map-public-track";
import { ShipmentTrackView } from "@/components/track/shipment-track-view";
import { TrackSearchBar } from "@/components/track/track-search-bar";
import { TrackEmptyState, TrackLoadingSkeleton } from "@/components/track/track-states";

export const Route = createFileRoute("/track")({
  validateSearch: (search: Record<string, unknown>) => ({
    code: typeof search.code === "string" ? search.code : "",
  }),
  head: () => ({
    meta: [
      { title: pageTitle("Track a Shipment — Live Map & Status") },
      {
        name: "description",
        content: `Enter your ${brand.name} tracking number to follow your parcel or freight on a live map with full scan history and ETA.`,
      },
      { property: "og:title", content: pageTitle("Track a Shipment — Live Map & Status") },
      {
        property: "og:description",
        content: "Follow your parcel or freight on a live map with full scan history and ETA.",
      },
    ],
  }),
  component: TrackPage,
});

function TrackPage() {
  const navigate = useNavigate();
  const { code: initialCode } = Route.useSearch();
  const [query, setQuery] = useState(initialCode);
  const [result, setResult] = useState<Shipment | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(Boolean(initialCode.trim()));

  const track = useCallback(
    async (value: string) => {
      const code = value.trim();
      if (!code) return;

      setLoading(true);
      setNotFound(false);
      setErrorMessage(null);
      setResult(null);
      setHasSearched(true);

      void navigate({ to: "/track", search: { code }, replace: true });

      try {
        const data = await fetchPublicTrack(code);
        setResult(mapPublicTrackToShipment(data, Date.now()));
      } catch (err) {
        if (err instanceof PublicTrackError && err.status === 404) {
          setNotFound(true);
        } else {
          setErrorMessage(
            err instanceof PublicTrackError
              ? err.message
              : "Could not reach the tracking service. Please try again.",
          );
        }
      } finally {
        setLoading(false);
      }
    },
    [navigate],
  );

  useEffect(() => {
    if (initialCode.trim()) {
      void track(initialCode);
    }
  }, [initialCode, track]);

  const showCompactHeader = hasSearched || Boolean(result);

  return (
    <>
      {showCompactHeader ? (
        <section className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-lg font-bold">Track shipment</p>
              {result && (
                <p className="text-xs text-muted-foreground">
                  {result.origin} → {result.destination}
                </p>
              )}
            </div>
            <div className="w-full sm:max-w-md">
              <TrackSearchBar
                query={query}
                onQueryChange={setQuery}
                onSubmit={() => void track(query)}
                loading={loading}
                compact
              />
            </div>
          </div>
        </section>
      ) : (
        <section className="relative overflow-hidden bg-primary text-primary-foreground">
          <div aria-hidden className="grid-pattern absolute inset-0 opacity-30" />
          <div className="relative mx-auto max-w-6xl px-6 py-16">
            <p className="eyebrow text-primary-foreground/90">Live status</p>
            <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
              Track your shipment
            </h1>
            <p className="mt-4 max-w-xl text-lg opacity-85">
              Enter your tracking number to see the live position, every scan and the estimated
              delivery window.
            </p>
            <TrackSearchBar
              query={query}
              onQueryChange={setQuery}
              onSubmit={() => void track(query)}
              onSampleSelect={(code) => void track(code)}
              loading={loading}
            />
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
        {loading && <TrackLoadingSkeleton />}

        {notFound && !loading && (
          <div className="mb-8 rounded-lg border border-destructive/40 bg-destructive/10 p-6 text-sm">
            No shipment found for “{query}”. Try a sample code like RYAN-EU-DEMO-001.
          </div>
        )}

        {errorMessage && !notFound && !loading && (
          <div className="mb-8 rounded-lg border border-destructive/40 bg-destructive/10 p-6 text-sm">
            {errorMessage}
          </div>
        )}

        {result && !loading && <ShipmentTrackView shipment={result} />}

        {!result && !loading && !notFound && !errorMessage && !hasSearched && (
          <TrackEmptyState />
        )}
      </section>
    </>
  );
}
