/*
 * The web-app's one home for date and time display (#302). Every formatter
 * pins the en-US locale, so a timestamp reads the same on every page and
 * every machine. The zone stays the viewer's own unless a caller names one.
 * ESLint bans toLocaleDateString/toLocaleTimeString, `new Date(..).toLocaleString`
 * and `new Intl.DateTimeFormat` everywhere else in src/.
 */

const LOCALE = "en-US";

/** Formats an instant with explicit Intl options, in the pinned locale — for a domain-specific shape (a zone, a weekday). */
export function formatDateTime(value: string | Date, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(LOCALE, options).format(new Date(value));
}

/** "Aug 16, 2026, 3:12 PM". */
export function formatAbsoluteDateTime(iso: string): string {
  return formatDateTime(iso, { dateStyle: "medium", timeStyle: "short" });
}

/** "Aug 16, 2026". */
export function formatDate(iso: string): string {
  return formatDateTime(iso, { dateStyle: "medium" });
}

/** "3:12:43 PM" — seconds kept, for a step log where order within a minute matters. */
export function formatTime(iso: string): string {
  return formatDateTime(iso, { timeStyle: "medium" });
}

/** "18 hours ago" / "in 2 minutes", relative to `now`. */
export function formatRelativeTime(iso: string, now: Date = new Date()): string {
  const diffMs = new Date(iso).getTime() - now.getTime();
  const diffMinutes = Math.round(diffMs / 60_000);
  const rtf = new Intl.RelativeTimeFormat(LOCALE, { numeric: "auto" });

  if (Math.abs(diffMinutes) < 60) return rtf.format(diffMinutes, "minute");
  const diffHours = Math.round(diffMinutes / 60);
  if (Math.abs(diffHours) < 24) return rtf.format(diffHours, "hour");
  const diffDays = Math.round(diffHours / 24);
  return rtf.format(diffDays, "day");
}

/** "4m 12s" from a raw seconds count. */
export function formatDurationSeconds(totalSeconds: number): string {
  const rounded = Math.max(0, Math.round(totalSeconds));
  const minutes = Math.floor(rounded / 60);
  const seconds = rounded % 60;

  if (minutes === 0) return `${seconds}s`;
  return `${minutes}m ${seconds}s`;
}

/** "4m 12s" between two ISO timestamps, or up to `now` if `endIso` is null (still running). */
export function formatDuration(startIso: string, endIso: string | null, now: Date = new Date()): string {
  const end = endIso ? new Date(endIso).getTime() : now.getTime();
  return formatDurationSeconds((end - new Date(startIso).getTime()) / 1000);
}
