import { Loader2, Search } from "lucide-react";
import { SAMPLE_TRACKING_CODES } from "@/lib/api/public-track";

type TrackSearchBarProps = {
  query: string;
  onQueryChange: (value: string) => void;
  onSubmit: () => void;
  onSampleSelect?: (code: string) => void;
  loading?: boolean;
  compact?: boolean;
};

export function TrackSearchBar({
  query,
  onQueryChange,
  onSubmit,
  onSampleSelect,
  loading = false,
  compact = false,
}: TrackSearchBarProps) {
  if (compact) {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="flex flex-col gap-2 sm:flex-row"
      >
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Tracking number"
            aria-label="Tracking number"
            className="h-10 w-full rounded-md border border-border bg-background pr-3 pl-9 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
          />
        </div>
        <button
          type="submit"
          className="btn-accent h-10 shrink-0 px-5 text-sm"
          disabled={loading}
        >
          {loading ? <Loader2 className="size-4 animate-spin" /> : "Track"}
        </button>
      </form>
    );
  }

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="mt-8 flex max-w-2xl flex-col gap-3 rounded-lg border border-primary-foreground/15 bg-primary/30 p-3 backdrop-blur sm:flex-row"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="e.g. TRK-2026-R-000001"
            aria-label="Tracking number"
            className="h-12 w-full rounded border border-border bg-background pr-4 pl-11 text-sm text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-accent/30"
          />
        </div>
        <button type="submit" className="btn-accent h-12 px-7 text-sm" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 inline size-4 animate-spin" />
              Tracking…
            </>
          ) : (
            "Track shipment"
          )}
        </button>
      </form>

      <div className="mt-5 flex flex-wrap items-center gap-2 text-xs opacity-85">
        Sample numbers:
        {SAMPLE_TRACKING_CODES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              onQueryChange(s);
              onSampleSelect?.(s);
            }}
            className="rounded-full border border-primary-foreground/30 px-3 py-1 font-medium transition-colors hover:border-accent hover:bg-accent/15 hover:text-accent"
          >
            {s}
          </button>
        ))}
      </div>
    </>
  );
}
