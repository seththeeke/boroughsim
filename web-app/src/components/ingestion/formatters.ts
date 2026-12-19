/* Small formatting helpers shared across the ingestion-metrics dashboard; time helpers live in format/dateTime.ts (#302). */

export { formatAbsoluteDateTime, formatRelativeTime } from "../format/dateTime";

/** 1,284 for small values; 12.9K/4.2M once it's large enough to compact. */
export function formatCompactNumber(value: number): string {
  if (value < 10_000) return value.toLocaleString("en-US");
  return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

/** Rounds up to a "clean" axis ceiling (10 / 25 / 50 / 100 / 250 / 500 / 1000 steps). */
export function niceMax(value: number): number {
  if (value <= 0) return 10;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalized = value / magnitude; /* always in [1, 10) */
  const step = normalized <= 1 ? 1 : normalized <= 2.5 ? 2.5 : normalized <= 5 ? 5 : 10;
  return step * magnitude;
}
