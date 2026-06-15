import {
  careerTexts,
  financeTexts,
  generalTexts,
  healthTexts,
  loveTexts,
  remedies,
  type BilingualText,
} from "../data/rashifalContent";
import { getRashiById } from "../data/rashiData";

export interface RashifalRatings {
  love: number;
  career: number;
  health: number;
  finance: number;
}

export interface Rashifal {
  general: BilingualText;
  love: BilingualText;
  career: BilingualText;
  health: BilingualText;
  finance: BilingualText;
  remedy: BilingualText;
  luckyNumber: number;
  luckyColor: { hi: string; en: string };
  luckyTime: BilingualText;
  rating: RashifalRatings;
}

const LUCKY_TIMES: BilingualText[] = [
  { hi: "सुबह 6-8", en: "6-8 AM" },
  { hi: "सुबह 9-11", en: "9-11 AM" },
  { hi: "दोपहर 12-2", en: "12-2 PM" },
  { hi: "दोपहर 3-5", en: "3-5 PM" },
  { hi: "शाम 6-8", en: "6-8 PM" },
];

export function seedFromDateAndRashi(date: Date, rashiId: number): number {
  const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}#${rashiId}`;
  let hash = 2166136261; // FNV-1a
  for (let i = 0; i < key.length; i++) {
    hash ^= key.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rand: () => number, arr: T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}

function rate(rand: () => number): number {
  return 1 + Math.floor(rand() * 5); // 1–5
}

function buildRashifal(seed: number, rashiId: number): Rashifal {
  const rand = mulberry32(seed);
  const rashi = getRashiById(rashiId);
  const colorIdx = Math.floor(rand() * rashi.luckyColorsHi.length);

  return {
    general: pick(rand, generalTexts),
    love: pick(rand, loveTexts),
    career: pick(rand, careerTexts),
    health: pick(rand, healthTexts),
    finance: pick(rand, financeTexts),
    remedy: pick(rand, remedies),
    luckyNumber: 1 + Math.floor(rand() * 9),
    luckyColor: {
      hi: rashi.luckyColorsHi[colorIdx],
      en: rashi.luckyColorsEn[colorIdx],
    },
    luckyTime: pick(rand, LUCKY_TIMES),
    rating: {
      love: rate(rand),
      career: rate(rand),
      health: rate(rand),
      finance: rate(rand),
    },
  };
}

export function getDailyRashifal(date: Date, rashiId: number): Rashifal {
  return buildRashifal(seedFromDateAndRashi(date, rashiId), rashiId);
}

function isoWeekNumber(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

export function getWeeklyRashifal(date: Date, rashiId: number): Rashifal {
  const seed =
    (date.getFullYear() * 100 + isoWeekNumber(date)) * 31 + rashiId * 7 + 0x9e37;
  return buildRashifal(seed >>> 0, rashiId);
}

export function getMonthlyRashifal(date: Date, rashiId: number): Rashifal {
  const seed =
    (date.getFullYear() * 100 + date.getMonth() + 1) * 53 + rashiId * 11 + 0x51f1;
  return buildRashifal(seed >>> 0, rashiId);
}
