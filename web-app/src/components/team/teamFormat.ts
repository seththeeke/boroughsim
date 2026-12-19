/* Display helpers for the team pages (#146). */

import { formatDateTime } from "../format/dateTime";

/** "12:04" in UTC. */
export function clockTime(iso: string): string {
  return iso.slice(11, 16);
}

/** "Fri, Oct 31" from a calendar date. */
export function meetingDay(date: string): string {
  return formatDateTime(`${date}T12:00:00Z`, { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
}
