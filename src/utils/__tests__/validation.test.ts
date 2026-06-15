import {
  IST_OFFSET_MIN,
  isFutureDate,
  isLeapYear,
  isPolarLatitude,
  isValidDateParts,
  isValidLatLon,
  isValidTimeParts,
  parseBirthDateIST,
  safeJsonParse,
  sanitizeName,
} from "../validation";

describe("isValidDateParts", () => {
  test("Feb 29 in leap years is valid", () => {
    expect(isValidDateParts(2000, 2, 29)).toBe(true);
    expect(isValidDateParts(2020, 2, 29)).toBe(true);
  });
  test("Feb 29 in non-leap years is rejected", () => {
    expect(isValidDateParts(1999, 2, 29)).toBe(false);
    expect(isValidDateParts(2100, 2, 29)).toBe(false);
  });
  test("month / day out of range is rejected", () => {
    expect(isValidDateParts(2000, 0, 1)).toBe(false);
    expect(isValidDateParts(2000, 13, 1)).toBe(false);
    expect(isValidDateParts(2000, 4, 31)).toBe(false); // April has 30
  });
  test("absurd years are rejected (range is 1700-2200)", () => {
    expect(isValidDateParts(1699, 1, 1)).toBe(false);
    expect(isValidDateParts(2201, 1, 1)).toBe(false);
  });
  test("historical births (e.g. 1869 — Gandhi) are accepted", () => {
    expect(isValidDateParts(1869, 10, 2)).toBe(true);
  });
});

describe("isLeapYear", () => {
  test.each([
    [2000, true],
    [1900, false],
    [2020, true],
    [2021, false],
    [2400, true],
  ])("isLeapYear(%i) = %s", (y, expected) => {
    expect(isLeapYear(y)).toBe(expected);
  });
});

describe("isValidTimeParts", () => {
  test("00:00 and 23:59 are valid", () => {
    expect(isValidTimeParts(0, 0)).toBe(true);
    expect(isValidTimeParts(23, 59)).toBe(true);
  });
  test("24:00 and 23:60 are rejected", () => {
    expect(isValidTimeParts(24, 0)).toBe(false);
    expect(isValidTimeParts(23, 60)).toBe(false);
  });
});

describe("parseBirthDateIST", () => {
  test("returns IST-anchored Date (UTC = IST - 5:30)", () => {
    const d = parseBirthDateIST("2000-01-15", "10:00")!;
    expect(d).not.toBeNull();
    // 10:00 IST = 04:30 UTC
    expect(d.getUTCHours()).toBe(4);
    expect(d.getUTCMinutes()).toBe(30);
  });
  test("midnight (00:00) parses", () => {
    const d = parseBirthDateIST("2000-01-15", "00:00")!;
    expect(d).not.toBeNull();
  });
  test("23:59 parses", () => {
    const d = parseBirthDateIST("2000-01-15", "23:59")!;
    expect(d).not.toBeNull();
  });
  test("Feb 29 in a leap year parses", () => {
    const d = parseBirthDateIST("2000-02-29", "12:00")!;
    expect(d).not.toBeNull();
    expect(d.getUTCMonth()).toBe(1); // Feb
  });
  test("invalid date returns null (not a crash)", () => {
    expect(parseBirthDateIST("not-a-date", "10:00")).toBeNull();
    expect(parseBirthDateIST("2001-02-29", "10:00")).toBeNull();
    expect(parseBirthDateIST("2000-13-01", "10:00")).toBeNull();
    expect(parseBirthDateIST("2000-01-01", "25:00")).toBeNull();
    expect(parseBirthDateIST("", "10:00")).toBeNull();
    expect(parseBirthDateIST(null, "10:00")).toBeNull();
  });
  test("offset constant is 330 minutes", () => {
    expect(IST_OFFSET_MIN).toBe(330);
  });
});

describe("isFutureDate", () => {
  test("future date is detected", () => {
    expect(isFutureDate(new Date(2999, 0, 1))).toBe(true);
  });
  test("past date is not", () => {
    expect(isFutureDate(new Date(1900, 0, 1))).toBe(false);
  });
});

describe("sanitizeName", () => {
  test("empty / whitespace-only → empty string", () => {
    expect(sanitizeName("")).toBe("");
    expect(sanitizeName("   ")).toBe("");
    expect(sanitizeName(null)).toBe("");
    expect(sanitizeName(undefined)).toBe("");
  });
  test("collapses whitespace", () => {
    expect(sanitizeName("  Ravi   Kumar  ")).toBe("Ravi Kumar");
  });
  test("emoji / devanagari survive", () => {
    expect(sanitizeName("रवि")).toBe("रवि");
    expect(sanitizeName("Anand 🙏")).toBe("Anand 🙏");
  });
  test("truncates very long names", () => {
    const long = "a".repeat(200);
    const s = sanitizeName(long);
    expect(s.length).toBeLessThanOrEqual(60);
    expect(s.endsWith("…")).toBe(true);
  });
});

describe("isValidLatLon", () => {
  test("valid coords", () => {
    expect(isValidLatLon(28.6, 77.2)).toBe(true);
    expect(isValidLatLon(-90, -180)).toBe(true);
    expect(isValidLatLon(90, 180)).toBe(true);
  });
  test("out of range", () => {
    expect(isValidLatLon(91, 0)).toBe(false);
    expect(isValidLatLon(0, 181)).toBe(false);
  });
  test("non-finite", () => {
    expect(isValidLatLon(NaN, 0)).toBe(false);
    expect(isValidLatLon(0, Infinity)).toBe(false);
  });
});

describe("isPolarLatitude", () => {
  test("flags Arctic/Antarctic circles and beyond", () => {
    expect(isPolarLatitude(67)).toBe(true);
    expect(isPolarLatitude(-70)).toBe(true);
    expect(isPolarLatitude(28.6)).toBe(false);
  });
});

describe("safeJsonParse", () => {
  test("valid JSON parses", () => {
    expect(safeJsonParse('{"a":1}', {})).toEqual({ a: 1 });
  });
  test("corrupted JSON returns fallback (does not throw)", () => {
    expect(safeJsonParse("{not json", { default: true })).toEqual({ default: true });
  });
  test("null/undefined returns fallback", () => {
    expect(safeJsonParse(null, [])).toEqual([]);
    expect(safeJsonParse(undefined, [])).toEqual([]);
  });
  test("empty string returns fallback", () => {
    expect(safeJsonParse("", [])).toEqual([]);
  });
});
