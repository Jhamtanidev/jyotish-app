import {
  getAllPlanetPositions,
  getAyanamsa,
  getFullPanchang,
  getMoonNakshatra,
  getMoonRashi,
  getNakshatra,
  getRashi,
  normalizeDegrees,
} from "../vedic";
import { parseBirthDateIST } from "../validation";

describe("Lahiri ayanamsa", () => {
  test("year 2000 is ~23.85°", () => {
    const a = getAyanamsa(new Date(2000, 0, 1));
    expect(a).toBeGreaterThan(23.7);
    expect(a).toBeLessThan(24.0);
  });
  test("year 2026 is ~24.2°", () => {
    const a = getAyanamsa(new Date(2026, 5, 12));
    expect(a).toBeGreaterThan(24.0);
    expect(a).toBeLessThan(24.4);
  });
  test("monotonic — ayanamsa(2026) > ayanamsa(2000)", () => {
    expect(getAyanamsa(new Date(2026, 5, 12))).toBeGreaterThan(getAyanamsa(new Date(2000, 0, 1)));
  });
});

describe("Panchang for June 12 2026 Delhi", () => {
  const date = new Date(2026, 5, 12, 0, 0, 0); // IST midnight (TZ pinned)
  const p = getFullPanchang(date, 28.6139, 77.209);

  test("sunrise between 5:00 and 5:45 AM IST", () => {
    expect(p.sunrise).not.toBeNull();
    const sr = p.sunrise!;
    expect(sr.getHours()).toBe(5);
    expect(sr.getMinutes()).toBeGreaterThanOrEqual(0);
    expect(sr.getMinutes()).toBeLessThan(45);
  });
  test("tithi at sunrise is Krishna Dwadashi", () => {
    expect(p.tithi.current.paksha).toBe("krishna");
    expect(p.tithi.current.nameEn).toBe("Dwadashi");
  });
  test("tithi ends 7:30-7:45 PM", () => {
    const t = p.tithi.endTime;
    expect(t.getHours()).toBe(19);
    expect(t.getMinutes()).toBeGreaterThanOrEqual(30);
    expect(t.getMinutes()).toBeLessThan(45);
  });
  test("moon rashi is Mesha (0)", () => {
    expect(p.moonRashi).toBe(0);
  });
  test("nakshatra at sunrise is Ashwini (0) or Bharani (1)", () => {
    expect([0, 1]).toContain(p.nakshatra.current.index);
  });
  test("vara is Friday", () => {
    expect(p.varaEn).toBe("Friday");
  });
});

describe("getRashi boundaries", () => {
  test.each([
    [0.0,   0],
    [29.9,  0],
    [30.0,  1],
    [59.9,  1],
    [60.0,  2],
    [89.9,  2],
    [90.0,  3],
    [119.9, 3],
    [120.0, 4],
    [149.9, 4],
    [150.0, 5],
    [179.9, 5],
    [180.0, 6],
    [209.9, 6],
    [210.0, 7],
    [239.9, 7],
    [240.0, 8],
    [269.9, 8],
    [270.0, 9],
    [299.9, 9],
    [300.0, 10],
    [329.9, 10],
    [330.0, 11],
    [359.9, 11],
  ])("getRashi(%f) = %i", (lon, expected) => {
    expect(getRashi(lon)).toBe(expected);
  });
});

describe("getNakshatra boundaries", () => {
  test("0° → Ashwini pada 1", () => {
    expect(getNakshatra(0)).toEqual({ index: 0, pada: 1 });
  });
  test("13.32° → Ashwini pada 4 (just under nakshatra boundary)", () => {
    const n = getNakshatra(13.32);
    expect(n.index).toBe(0);
    expect(n.pada).toBe(4);
  });
  test("13.34° → Bharani pada 1", () => {
    const n = getNakshatra(13.34);
    expect(n.index).toBe(1);
    expect(n.pada).toBe(1);
  });
  test("359° → Revati (index 26)", () => {
    expect(getNakshatra(359).index).toBe(26);
  });
  test("pada is always 1..4", () => {
    for (let lon = 0; lon < 360; lon += 0.7) {
      const n = getNakshatra(lon);
      expect(n.pada).toBeGreaterThanOrEqual(1);
      expect(n.pada).toBeLessThanOrEqual(4);
    }
  });
});

describe("longitude normalization", () => {
  test("negative wraps positive", () => {
    expect(normalizeDegrees(-10)).toBeCloseTo(350, 6);
    expect(getRashi(-1)).toBe(11);
  });
  test(">360 wraps", () => {
    expect(normalizeDegrees(370)).toBeCloseTo(10, 6);
    expect(normalizeDegrees(720)).toBeCloseTo(0, 6);
    expect(getRashi(390)).toBe(1);
  });
});

describe("All-planet positions", () => {
  const positions = getAllPlanetPositions(new Date(2026, 5, 12));

  test("returns all 9 grahas", () => {
    expect(positions).toHaveLength(9);
  });
  test("each has finite longitude in [0,360)", () => {
    for (const p of positions) {
      expect(p.longitude).toBeGreaterThanOrEqual(0);
      expect(p.longitude).toBeLessThan(360);
      expect(Number.isFinite(p.longitude)).toBe(true);
    }
  });
  test("retrograde flag is a boolean (never throws)", () => {
    for (const p of positions) {
      expect(typeof p.isRetrograde).toBe("boolean");
    }
  });
  test("sun and moon are never marked retrograde", () => {
    const sun = positions.find((p) => p.planet === "sun")!;
    const moon = positions.find((p) => p.planet === "moon")!;
    expect(sun.isRetrograde).toBe(false);
    expect(moon.isRetrograde).toBe(false);
  });
});

describe("True lunar node (Rahu)", () => {
  // Mean-node value for J2000.0 noon UTC ≈ 125.04°, sidereal Rahu (subtract
  // ayanamsa 23.85°) ≈ 101.2°. True node oscillates ±1.5° around mean.
  const date = new Date(Date.UTC(2000, 0, 1, 6, 30)); // 12:00 IST
  const positions = getAllPlanetPositions(date);
  const rahu = positions.find((p) => p.planet === "rahu")!;
  const ketu = positions.find((p) => p.planet === "ketu")!;

  test("does not throw", () => {
    expect(rahu).toBeDefined();
    expect(ketu).toBeDefined();
  });

  test("true Rahu is within ~1.5° of the mean (~101.2°)", () => {
    const MEAN_RAHU_SIDEREAL = 101.2;
    expect(Math.abs(rahu.longitude - MEAN_RAHU_SIDEREAL)).toBeLessThan(1.6);
  });

  test("Ketu is exactly 180° from Rahu", () => {
    const diff = Math.abs(((ketu.longitude - rahu.longitude + 360) % 360) - 180);
    expect(diff).toBeLessThan(0.01);
  });

  test("Rahu/Ketu have finite longitudes in [0,360)", () => {
    for (const p of [rahu, ketu]) {
      expect(Number.isFinite(p.longitude)).toBe(true);
      expect(p.longitude).toBeGreaterThanOrEqual(0);
      expect(p.longitude).toBeLessThan(360);
    }
  });
});

describe("IST timezone consistency", () => {
  test("parseBirthDateIST + getMoonRashi gives stable result for same input", () => {
    const d1 = parseBirthDateIST("1995-01-01", "10:00")!;
    const d2 = parseBirthDateIST("1995-01-01", "10:00")!;
    expect(getMoonRashi(d1)).toBe(getMoonRashi(d2));
    expect(getMoonNakshatra(d1).index).toBe(getMoonNakshatra(d2).index);
  });
});
