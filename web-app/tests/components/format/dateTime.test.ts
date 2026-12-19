import { describe, expect, it } from "vitest";
import {
  formatAbsoluteDateTime,
  formatDate,
  formatDateTime,
  formatDuration,
  formatDurationSeconds,
  formatRelativeTime,
  formatTime,
} from "../../../src/components/format/dateTime";

/* The presets use the viewer's zone, so they're checked by shape; formatDateTime with a named zone is checked exactly. */
const ISO = "2026-08-16T15:12:43.894Z";

describe("formatDateTime", () => {
  it("formats in en-US with the caller's zone and options", () => {
    expect(formatDateTime(ISO, { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" })).toMatch(/^Aug 16, 2026, 3:12\sPM$/);
    expect(formatDateTime(ISO, { month: "short", day: "numeric", year: "numeric", timeZone: "America/New_York" })).toBe("Aug 16, 2026");
  });

  it("accepts a Date as well as an ISO string", () => {
    expect(formatDateTime(new Date(ISO), { hour: "numeric", timeZone: "UTC" })).toMatch(/^3\sPM$/);
  });
});

describe("formatAbsoluteDateTime", () => {
  it("returns the medium date + short time shape", () => {
    expect(formatAbsoluteDateTime(ISO)).toMatch(/^[A-Z][a-z]{2} \d{1,2}, 2026, \d{1,2}:\d{2}\s[AP]M$/);
  });
});

describe("formatDate", () => {
  it("returns the medium date shape", () => {
    expect(formatDate(ISO)).toMatch(/^Aug 1[67], 2026$/);
  });
});

describe("formatTime", () => {
  it("returns a time with seconds", () => {
    expect(formatTime(ISO)).toMatch(/^\d{1,2}:\d{2}:43\s[AP]M$/);
  });
});

describe("formatRelativeTime", () => {
  const now = new Date("2026-08-16T12:00:00.000Z");

  it("formats minutes for a recent past time", () => {
    expect(formatRelativeTime("2026-08-16T11:45:00.000Z", now)).toBe("15 minutes ago");
  });

  it("formats hours for a time within the last day", () => {
    expect(formatRelativeTime("2026-08-16T06:00:00.000Z", now)).toBe("6 hours ago");
  });

  it("formats days for a time more than a day ago", () => {
    expect(formatRelativeTime("2026-08-14T12:00:00.000Z", now)).toBe("2 days ago");
  });

  it("formats a future time", () => {
    expect(formatRelativeTime("2026-08-16T12:30:00.000Z", now)).toBe("in 30 minutes");
  });

  it("defaults `now` to the current time", () => {
    expect(formatRelativeTime(new Date().toISOString())).toBe("this minute");
  });
});

describe("formatDuration", () => {
  it("formats seconds only under a minute", () => {
    expect(formatDuration("2026-08-16T12:00:00.000Z", "2026-08-16T12:00:45.000Z")).toBe("45s");
  });

  it("formats minutes and seconds", () => {
    expect(formatDuration("2026-08-16T12:00:00.000Z", "2026-08-16T12:04:12.000Z")).toBe("4m 12s");
  });

  it("measures up to `now` when endIso is null (still running)", () => {
    expect(formatDuration("2026-08-16T12:08:00.000Z", null, new Date("2026-08-16T12:10:00.000Z"))).toBe("2m 0s");
  });

  it("never returns a negative duration", () => {
    expect(formatDuration("2026-08-16T12:05:00.000Z", "2026-08-16T12:04:00.000Z")).toBe("0s");
  });
});

describe("formatDurationSeconds", () => {
  it("formats minutes and seconds", () => {
    expect(formatDurationSeconds(318)).toBe("5m 18s");
  });

  it("rounds a fractional seconds value", () => {
    expect(formatDurationSeconds(45.6)).toBe("46s");
  });

  it("never returns a negative duration", () => {
    expect(formatDurationSeconds(-5)).toBe("0s");
  });
});
