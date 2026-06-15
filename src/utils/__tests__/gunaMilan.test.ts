import { computeGunaMilan } from "../gunaMilan";
import { parseBirthDateIST } from "../validation";

const BOY1 = { date: parseBirthDateIST("1995-01-01", "10:00")! };
const GIRL1 = { date: parseBirthDateIST("1997-06-15", "14:30")! };
const BOY2 = { date: parseBirthDateIST("1990-04-05", "08:00")! };
const GIRL2 = { date: parseBirthDateIST("1992-12-22", "18:00")! };

describe("Guna Milan distinct results", () => {
  test("two different pairs produce different totals", () => {
    const a = computeGunaMilan(BOY1, GIRL1);
    const b = computeGunaMilan(BOY2, GIRL2);
    expect(a.total).not.toBe(b.total);
  });
  test("swapping boy/girl can change the total (Varna is asymmetric)", () => {
    const a = computeGunaMilan(BOY1, GIRL1);
    const b = computeGunaMilan(GIRL1, BOY1);
    // they may equal sometimes, but the Varna koota direction differs
    expect(a.kootas).not.toEqual(b.kootas);
  });
});

describe("Score bounds", () => {
  const r = computeGunaMilan(BOY1, GIRL1);

  test("total is between 0 and 36", () => {
    expect(r.total).toBeGreaterThanOrEqual(0);
    expect(r.total).toBeLessThanOrEqual(36);
  });
  test("max is 36", () => {
    expect(r.max).toBe(36);
  });
  test("each koota stays within its max", () => {
    const expected: Record<string, number> = {
      varna: 1, vashya: 2, tara: 3, yoni: 4,
      grahaMaitri: 5, gana: 6, bhakoot: 7, nadi: 8,
    };
    for (const k of r.kootas) {
      expect(k.max).toBe(expected[k.key]);
      expect(k.obtained).toBeGreaterThanOrEqual(0);
      expect(k.obtained).toBeLessThanOrEqual(k.max);
    }
  });
});

describe("Nadi dosha — same nakshatra", () => {
  test("identical birth → Nadi obtained = 0", () => {
    const r = computeGunaMilan(
      { date: parseBirthDateIST("2000-01-01", "12:00")! },
      { date: parseBirthDateIST("2000-01-01", "12:00")! }
    );
    const nadi = r.kootas.find((k) => k.key === "nadi")!;
    expect(nadi.obtained).toBe(0);
  });
});

describe("Manglik check", () => {
  test("returns booleans for both", () => {
    const r = computeGunaMilan(BOY1, GIRL1);
    expect(typeof r.manglik.boy).toBe("boolean");
    expect(typeof r.manglik.girl).toBe("boolean");
  });
  test("status reflects boy+girl manglik state", () => {
    const r = computeGunaMilan(BOY1, GIRL1);
    if (r.manglik.boy && r.manglik.girl) expect(r.manglik.status).toBe("neutralized");
    else if (!r.manglik.boy && !r.manglik.girl) expect(r.manglik.status).toBe("compatible");
    else expect(r.manglik.status).toBe("warning");
  });
});

describe("Verdict thresholds", () => {
  test("each verdict label is in the allowed set", () => {
    const r = computeGunaMilan(BOY1, GIRL1);
    expect(["excellent", "good", "average", "poor"]).toContain(r.verdict);
  });
});
