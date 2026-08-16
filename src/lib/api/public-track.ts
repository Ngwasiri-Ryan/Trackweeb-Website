import type { PublicTrackResponse } from "@/lib/track-service";

export type PublicTrackMap = PublicTrackResponse["map"];
export type PublicTrackTimelineEvent = PublicTrackResponse["timeline"][number];
export type { PublicTrackResponse };

export { fetchPublicTrack, SAMPLE_TRACKING_CODES } from "@/lib/track-service";
export { PublicTrackError } from "@/lib/api/client";

export function publicBarcodeUrl(trackingCode: string) {
  const base = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "");
  if (!base) return "";
  return `${base}/api/v1/public/track/${encodeURIComponent(trackingCode.trim())}/barcode`;
}
