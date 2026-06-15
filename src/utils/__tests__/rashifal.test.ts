import { getDailyRashifal, getMonthlyRashifal, getWeeklyRashifal } from "../rashifalEngine";

describe("Determinism", () => {
  test("same date + same rashi → identical result", () => {
    const d = new Date(2026, 5, 12);
    const a = getDailyRashifal(d, 3);
    const b = getDailyRashifal(d, 3);
    expect(a).toEqual(b);
  });
  test("weekly is also deterministic", () => {
    const d = new Date(2026, 5, 12);
    expect(getWeeklyRashifal(d, 0)).toEqual(getWeeklyRashifal(d, 0));
  });
  test("monthly is also deterministic", () => {
    const d = new Date(2026, 5, 12);
    expect(getMonthlyRashifal(d, 11)).toEqual(getMonthlyRashifal(d, 11));
  });
});

describe("Variation across rashis", () => {
  test("at least 6 of 12 rashis differ on the same date (general text)", () => {
    const d = new Date(2026, 5, 12);
    const texts = new Set<string>();
    for (let r = 0; r < 12; r++) {
      texts.add(getDailyRashifal(d, r).general.hi);
    }
    expect(texts.size).toBeGreaterThanOrEqual(6);
  });
});

describe("Shape validity", () => {
  const r = getDailyRashifal(new Date(2026, 5, 12), 0);

  test("luckyNumber in [1,9]", () => {
    expect(r.luckyNumber).toBeGreaterThanOrEqual(1);
    expect(r.luckyNumber).toBeLessThanOrEqual(9);
  });
  test("ratings in [1,5] for each axis", () => {
    for (const key of ["love", "career", "health", "finance"] as const) {
      const v = r.rating[key];
      expect(v).toBeGreaterThanOrEqual(1);
      expect(v).toBeLessThanOrEqual(5);
    }
  });
  test.each([
    "general", "love", "career", "health", "finance", "remedy",
  ] as const)("'%s' has non-empty hi+en strings", (field) => {
    expect(r[field].hi.length).toBeGreaterThan(0);
    expect(r[field].en.length).toBeGreaterThan(0);
  });
  test("luckyColor and luckyTime are non-empty", () => {
    expect(r.luckyColor.hi.length).toBeGreaterThan(0);
    expect(r.luckyTime.hi.length).toBeGreaterThan(0);
  });
});
