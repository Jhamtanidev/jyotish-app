/**
 * Input validation, sanitization, and crash-proof guards.
 *
 * Birth dates/times are always interpreted as IST (UTC+5:30) so the same
 * birth string produces the same chart regardless of which timezone the
 * user's device is set to.
 */

export const IST_OFFSET_MIN = 5 * 60 + 30; // 330
const IST_OFFSET_MS = IST_OFFSET_MIN * 60_000;

const NAME_MAX_LEN = 60;

// ──────────────────────────────────────────────────────────────
// Date / time validity
// ──────────────────────────────────────────────────────────────

export function isValidDateParts(year: number, month: number, day: number): boolean {
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) return false;
  if (year < 1700 || year > 2200) return false;
  if (month < 1 || month > 12) return false;
  if (day < 1 || day > 31) return false;
  const d = new Date(Date.UTC(year, month - 1, day));
  return (
    d.getUTCFullYear() === year &&
    d.getUTCMonth() === month - 1 &&
    d.getUTCDate() === day
  );
}

export function isValidTimeParts(hour: number, minute: number): boolean {
  return (
    Number.isInteger(hour) &&
    Number.isInteger(minute) &&
    hour >= 0 && hour <= 23 &&
    minute >= 0 && minute <= 59
  );
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_RE = /^(\d{2}):(\d{2})$/;

/**
 * Parse a birth date+time string pair as a moment in IST.
 * Returns null for any malformed or impossible input.
 */
export function parseBirthDateIST(
  dob: string | undefined | null,
  tob: string | undefined | null
): Date | null {
  if (!dob || !tob) return null;
  const dm = DATE_RE.exec(dob.trim());
  const tm = TIME_RE.exec(tob.trim());
  if (!dm || !tm) return null;
  const y = +dm[1], m = +dm[2], d = +dm[3];
  const h = +tm[1], mi = +tm[2];
  if (!isValidDateParts(y, m, d) || !isValidTimeParts(h, mi)) return null;
  // IST wall-clock → UTC ms: UTC ms = (IST wall-clock as UTC ms) - IST offset
  const utcMs = Date.UTC(y, m - 1, d, h, mi) - IST_OFFSET_MS;
  return new Date(utcMs);
}

/** Return true if the given Date is strictly in the future (used to warn on bad DOB). */
export function isFutureDate(date: Date, now: Date = new Date()): boolean {
  return date.getTime() > now.getTime();
}

// ──────────────────────────────────────────────────────────────
// Name sanitization (for display only — does NOT block chart compute)
// ──────────────────────────────────────────────────────────────

export function sanitizeName(input: string | undefined | null): string {
  if (!input) return "";
  // Trim and collapse internal whitespace
  const cleaned = input.replace(/\s+/g, " ").trim();
  if (cleaned.length === 0) return "";
  // Hard cap so long pastes can't break the layout
  if (cleaned.length > NAME_MAX_LEN) {
    return cleaned.slice(0, NAME_MAX_LEN - 1) + "…";
  }
  return cleaned;
}

// ──────────────────────────────────────────────────────────────
// Lat / lon
// ──────────────────────────────────────────────────────────────

export function isValidLatLon(lat: unknown, lon: unknown): lat is number {
  return (
    typeof lat === "number" && Number.isFinite(lat) && lat >= -90  && lat <= 90 &&
    typeof lon === "number" && Number.isFinite(lon) && lon >= -180 && lon <= 180
  );
}

/** Locations beyond polar circles can experience no sunrise/sunset for parts of the year. */
export function isPolarLatitude(lat: number): boolean {
  return Math.abs(lat) >= 66.5;
}

// ──────────────────────────────────────────────────────────────
// Safe JSON parse (used by stores reading AsyncStorage)
// ──────────────────────────────────────────────────────────────

export function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (raw == null || raw === "") return fallback;
  try {
    const parsed = JSON.parse(raw) as T;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

// ──────────────────────────────────────────────────────────────
// Crash-proof try wrapper
// ──────────────────────────────────────────────────────────────

/** Run fn; if it throws, log the error tag and return fallback. */
export function tryOrFallback<T>(fn: () => T, fallback: T, tag = "tryOrFallback"): T {
  try {
    return fn();
  } catch (e) {
    if (typeof console !== "undefined") {
      console.warn(`[${tag}]`, e);
    }
    return fallback;
  }
}
