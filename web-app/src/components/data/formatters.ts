/*
 * Small formatting helpers scoped to the /data feature. The timestamp and
 * duration helpers are defined once in format/dateTime.ts (#302);
 * formatBytes/formatMillis are specific to WarehouseJobRun's query stats.
 */

export { formatAbsoluteDateTime, formatDuration } from "../format/dateTime";

/** "4.0 MB" / "128 KB" / "512 B" — null renders as an em dash by the caller, not here. */
export function formatBytes(bytes: number): string {
  if (bytes < 1_024) return `${bytes} B`;
  if (bytes < 1_024 * 1_024) return `${(bytes / 1_024).toFixed(1)} KB`;
  return `${(bytes / (1_024 * 1_024)).toFixed(1)} MB`;
}

/** "1.84s" for >=1000ms, otherwise "842 ms". */
export function formatMillis(millis: number): string {
  if (millis >= 1_000) return `${(millis / 1_000).toFixed(2)}s`;
  return `${Math.round(millis)} ms`;
}
