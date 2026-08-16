import { format, formatDistanceToNow, parseISO } from "date-fns";

export function formatDateTime(iso: string | null | undefined) {
  if (!iso) return "—";
  try {
    return format(parseISO(iso), "MMM d, yyyy · h:mm a");
  } catch {
    return iso;
  }
}

export function formatRelative(iso: string | null | undefined) {
  if (!iso) return "—";
  try {
    return formatDistanceToNow(parseISO(iso), { addSuffix: true });
  } catch {
    return iso;
  }
}

export function formatDurationFromHours(hours: number | null | undefined): string {
  if (hours == null || hours <= 0 || !Number.isFinite(hours)) return "—";
  const totalMinutes = Math.max(1, Math.round(hours * 60));
  const days = Math.floor(totalMinutes / (24 * 60));
  const hrs = Math.floor((totalMinutes % (24 * 60)) / 60);
  const mins = totalMinutes % 60;
  const parts: string[] = [];
  if (days > 0) parts.push(`${days} day${days === 1 ? "" : "s"}`);
  if (hrs > 0) parts.push(`${hrs} hr${hrs === 1 ? "" : "s"}`);
  if (mins > 0 && days === 0) parts.push(`${mins} min${mins === 1 ? "" : "s"}`);
  return parts.join(" ") || "1 min";
}
