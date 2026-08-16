import { MapPin, Package, Route, Search } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function TrackLoadingSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Skeleton className="min-h-[320px] rounded-lg sm:min-h-[380px] lg:min-h-[480px]" />
        <div className="space-y-4 rounded-lg border border-border p-6">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-6 w-28 rounded-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-2.5 w-full rounded-full" />
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Skeleton className="h-12" />
            <Skeleton className="h-12" />
            <Skeleton className="h-12" />
            <Skeleton className="h-12" />
          </div>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Skeleton className="h-64 rounded-lg" />
        <Skeleton className="h-64 rounded-lg" />
      </div>
    </div>
  );
}

export function TrackEmptyState() {
  const steps = [
    {
      icon: Search,
      title: "Enter your code",
      body: "Use the tracking number from your booking confirmation or shipping label.",
    },
    {
      icon: MapPin,
      title: "Follow live position",
      body: "See your shipment move along the real route on an interactive map.",
    },
    {
      icon: Route,
      title: "Get honest ETAs",
      body: "Distance, travel time and arrival estimates update as the trip progresses.",
    },
  ];

  return (
    <div className="surface-card rounded-lg p-8 text-center sm:p-12">
      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent/12">
        <Package className="size-7 text-accent" />
      </div>
      <h2 className="mt-5 font-display text-2xl font-bold">Track a shipment</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        Enter a tracking number above to see live map position, scan history and delivery
        estimates.
      </p>
      <ol className="mx-auto mt-10 grid max-w-3xl gap-6 text-left sm:grid-cols-3">
        {steps.map(({ icon: Icon, title, body }, i) => (
          <li key={title} className="rounded-lg border border-border bg-secondary/40 p-5">
            <span className="flex size-9 items-center justify-center rounded-md bg-accent/12 text-sm font-bold text-accent">
              {i + 1}
            </span>
            <Icon className="mt-4 size-5 text-accent" />
            <p className="mt-2 text-sm font-semibold">{title}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
