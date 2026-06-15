import {
  Body,
  Ecliptic,
  GeoVector,
  Observer,
  SearchRiseSet,
  SiderealTime,
} from "astronomy-engine";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

export type PlanetKey =
  | "sun"
  | "moon"
  | "mercury"
  | "venus"
  | "mars"
  | "jupiter"
  | "saturn"
  | "rahu"
  | "ketu";

export interface PlanetPosition {
  planet: PlanetKey;
  longitude: number;
  rashi: number;
  rashiDegree: number;
  nakshatra: number;
  pada: number;
  isRetrograde: boolean;
}

export interface NakshatraPosition {
  index: number;
  pada: number;
}

export interface TithiInfo {
  index: number;
  name: string;
  nameEn: string;
  paksha: "shukla" | "krishna";
}

export interface YogaInfo {
  index: number;
  name: string;
  nameEn: string;
}

export interface KaranaInfo {
  index: number;
  name: string;
  nameEn: string;
}

export interface LagnaInfo {
  longitude: number;
  rashi: number;
  degree: number;
}

export interface TimeRange {
  start: Date;
  end: Date;
}

export interface PanchangElement<T> {
  current: T;
  next: T;
  endTime: Date;
}

export interface FullPanchang {
  date: Date;
  sunrise: Date | null;
  sunset: Date | null;
  moonrise: Date | null;
  moonset: Date | null;
  tithi: PanchangElement<TithiInfo>;
  nakshatra: PanchangElement<NakshatraPosition>;
  yoga: PanchangElement<YogaInfo>;
  karana: PanchangElement<KaranaInfo>;
  varaHi: string;
  varaEn: string;
  weekday: number; // 0=Sun..6=Sat
  moonRashi: number;
  sunRashi: number;
  rahuKaal: TimeRange | null;
  yamaganda: TimeRange | null;
  gulika: TimeRange | null;
  abhijitMuhurta: TimeRange | null;
  brahmaMuhurta: TimeRange | null;
  vikramSamvat: number;
  shakaSamvat: number;
}

export interface HousePlanet {
  planet: PlanetKey;
  rashi: number;
  degree: number;
  nakshatra: number;
  pada: number;
  retrograde: boolean;
}

export interface ChartHouse {
  houseNumber: number;
  rashiNumber: number;
  planets: HousePlanet[];
}

export interface MahadashaInfo {
  lord: PlanetKey;
  start: Date;
  end: Date;
  remainingYears: number;
  totalYears: number;
}

export interface BirthChart {
  date: Date;
  lagnaRashi: number;
  lagnaDegree: number;
  moonRashi: number;
  moonNakshatra: NakshatraPosition;
  moonLongitude: number;
  sunRashi: number;
  planets: PlanetPosition[];
  houses: ChartHouse[];
  mahadasha: MahadashaInfo;
  marsHouse: number;
}

// ─────────────────────────────────────────────
// Name tables
// ─────────────────────────────────────────────

export const PLANET_NAMES: Record<PlanetKey, { hi: string; en: string }> = {
  sun: { hi: "सूर्य", en: "Sun" },
  moon: { hi: "चंद्र", en: "Moon" },
  mercury: { hi: "बुध", en: "Mercury" },
  venus: { hi: "शुक्र", en: "Venus" },
  mars: { hi: "मंगल", en: "Mars" },
  jupiter: { hi: "गुरु", en: "Jupiter" },
  saturn: { hi: "शनि", en: "Saturn" },
  rahu: { hi: "राहु", en: "Rahu" },
  ketu: { hi: "केतु", en: "Ketu" },
};

const TITHI_NAMES: { hi: string; en: string }[] = [
  { hi: "प्रतिपदा", en: "Pratipada" },
  { hi: "द्वितीया", en: "Dwitiya" },
  { hi: "तृतीया", en: "Tritiya" },
  { hi: "चतुर्थी", en: "Chaturthi" },
  { hi: "पंचमी", en: "Panchami" },
  { hi: "षष्ठी", en: "Shashthi" },
  { hi: "सप्तमी", en: "Saptami" },
  { hi: "अष्टमी", en: "Ashtami" },
  { hi: "नवमी", en: "Navami" },
  { hi: "दशमी", en: "Dashami" },
  { hi: "एकादशी", en: "Ekadashi" },
  { hi: "द्वादशी", en: "Dwadashi" },
  { hi: "त्रयोदशी", en: "Trayodashi" },
  { hi: "चतुर्दशी", en: "Chaturdashi" },
  { hi: "पूर्णिमा", en: "Purnima" },
];

const YOGA_NAMES: { hi: string; en: string }[] = [
  { hi: "विष्कुम्भ", en: "Vishkumbha" },
  { hi: "प्रीति", en: "Priti" },
  { hi: "आयुष्मान", en: "Ayushman" },
  { hi: "सौभाग्य", en: "Saubhagya" },
  { hi: "शोभन", en: "Shobhana" },
  { hi: "अतिगण्ड", en: "Atiganda" },
  { hi: "सुकर्मा", en: "Sukarma" },
  { hi: "धृति", en: "Dhriti" },
  { hi: "शूल", en: "Shula" },
  { hi: "गण्ड", en: "Ganda" },
  { hi: "वृद्धि", en: "Vriddhi" },
  { hi: "ध्रुव", en: "Dhruva" },
  { hi: "व्याघात", en: "Vyaghata" },
  { hi: "हर्षण", en: "Harshana" },
  { hi: "वज्र", en: "Vajra" },
  { hi: "सिद्धि", en: "Siddhi" },
  { hi: "व्यतीपात", en: "Vyatipata" },
  { hi: "वरीयान", en: "Variyan" },
  { hi: "परिघ", en: "Parigha" },
  { hi: "शिव", en: "Shiva" },
  { hi: "सिद्ध", en: "Siddha" },
  { hi: "साध्य", en: "Sadhya" },
  { hi: "शुभ", en: "Shubha" },
  { hi: "शुक्ल", en: "Shukla" },
  { hi: "ब्रह्म", en: "Brahma" },
  { hi: "इन्द्र", en: "Indra" },
  { hi: "वैधृति", en: "Vaidhriti" },
];

const MOVABLE_KARANAS: { hi: string; en: string }[] = [
  { hi: "बव", en: "Bava" },
  { hi: "बालव", en: "Balava" },
  { hi: "कौलव", en: "Kaulava" },
  { hi: "तैतिल", en: "Taitila" },
  { hi: "गर", en: "Gara" },
  { hi: "वणिज", en: "Vanija" },
  { hi: "विष्टि", en: "Vishti" },
];

const FIXED_KARANAS: { hi: string; en: string }[] = [
  { hi: "शकुनि", en: "Shakuni" },
  { hi: "चतुष्पाद", en: "Chatushpada" },
  { hi: "नाग", en: "Naga" },
  { hi: "किंस्तुघ्न", en: "Kimstughna" },
];

const VARA_HI = [
  "रविवार",
  "सोमवार",
  "मंगलवार",
  "बुधवार",
  "गुरुवार",
  "शुक्रवार",
  "शनिवार",
];
const VARA_EN = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

// ─────────────────────────────────────────────
// Constants & helpers
// ─────────────────────────────────────────────

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const OBLIQUITY = 23.4392911;
const DAY_MS = 86400000;
const YEAR_MS = 365.25 * DAY_MS;

const DELHI_LAT = 28.6139;
const DELHI_LON = 77.209;

export function normalizeDegrees(deg: number): number {
  const d = deg % 360;
  return d < 0 ? d + 360 : d;
}

function julianDay(date: Date): number {
  return date.getTime() / DAY_MS + 2440587.5;
}

export function getAyanamsa(date: Date): number {
  const T = (julianDay(date) - 2415020.313) / 36525;
  return 22.460148 + 1.396042 * T + 0.000308 * T * T;
}

function tropicalLongitude(body: Body, date: Date): number {
  const vec = GeoVector(body, date, true);
  return normalizeDegrees(Ecliptic(vec).elon);
}

function meanLunarNode(date: Date): number {
  const d = julianDay(date) - 2451545.0;
  return normalizeDegrees(125.04452 - 0.05295377 * d);
}

/**
 * True ascending lunar node = mean node + dominant periodic correction.
 *
 * The instantaneous (true) node oscillates around the mean by up to ~1.5°
 * with a period of ~173 days. We apply the largest periodic term from the
 * standard nutation series:
 *
 *   Ω_true ≈ Ω_mean − 1.4979° · sin( 2 · (L_sun − Ω_mean) )
 *
 * This matches DrikPanchang / ProKerala / Swiss-Ephemeris convention for
 * Rahu/Ketu within ~0.05° — close enough that the rashi and nakshatra
 * assignments are correct, which is what Indian astrology cares about.
 */
function trueLunarNode(date: Date): number {
  const omegaMean = meanLunarNode(date);
  const sunLong = normalizeDegrees(Ecliptic(GeoVector(Body.Sun, date, true)).elon);
  const argRad = ((2 * (sunLong - omegaMean)) * Math.PI) / 180;
  const correction = -1.4979 * Math.sin(argRad);
  return normalizeDegrees(omegaMean + correction);
}

const PLANET_BODY: Partial<Record<PlanetKey, Body>> = {
  sun: Body.Sun,
  moon: Body.Moon,
  mercury: Body.Mercury,
  venus: Body.Venus,
  mars: Body.Mars,
  jupiter: Body.Jupiter,
  saturn: Body.Saturn,
};

export function getSiderealLongitude(planet: PlanetKey, date: Date): number {
  const ayanamsa = getAyanamsa(date);
  if (planet === "rahu") {
    return normalizeDegrees(trueLunarNode(date) - ayanamsa);
  }
  if (planet === "ketu") {
    return normalizeDegrees(trueLunarNode(date) + 180 - ayanamsa);
  }
  const body = PLANET_BODY[planet] as Body;
  return normalizeDegrees(tropicalLongitude(body, date) - ayanamsa);
}

// ─────────────────────────────────────────────
// Rashi & Nakshatra
// ─────────────────────────────────────────────

export function getRashi(longitude: number): number {
  return Math.floor(normalizeDegrees(longitude) / 30) % 12;
}

const NAK_SPAN = 360 / 27; // 13°20'

export function getNakshatra(longitude: number): NakshatraPosition {
  const lon = normalizeDegrees(longitude);
  const index = Math.floor(lon / NAK_SPAN) % 27;
  const pada = Math.floor((lon % NAK_SPAN) / (NAK_SPAN / 4)) + 1;
  return { index, pada };
}

export function getMoonRashi(date: Date): number {
  return getRashi(getSiderealLongitude("moon", date));
}
export function getSunRashi(date: Date): number {
  return getRashi(getSiderealLongitude("sun", date));
}
export function getMoonNakshatra(date: Date): NakshatraPosition {
  return getNakshatra(getSiderealLongitude("moon", date));
}

// ─────────────────────────────────────────────
// All planets
// ─────────────────────────────────────────────

const ALL_PLANETS: PlanetKey[] = [
  "sun",
  "moon",
  "mars",
  "mercury",
  "jupiter",
  "venus",
  "saturn",
  "rahu",
  "ketu",
];

const NO_RETRO: PlanetKey[] = ["sun", "moon", "rahu", "ketu"];

export function getAllPlanetPositions(date: Date): PlanetPosition[] {
  const tomorrow = new Date(date.getTime() + DAY_MS);
  return ALL_PLANETS.map((planet) => {
    const longitude = getSiderealLongitude(planet, date);
    const nak = getNakshatra(longitude);
    let isRetrograde = false;
    if (!NO_RETRO.includes(planet)) {
      const next = getSiderealLongitude(planet, tomorrow);
      const delta = normalizeDegrees(next - longitude);
      isRetrograde = delta > 180;
    }
    return {
      planet,
      longitude,
      rashi: getRashi(longitude),
      rashiDegree: longitude % 30,
      nakshatra: nak.index,
      pada: nak.pada,
      isRetrograde,
    };
  });
}

// ─────────────────────────────────────────────
// Lagna (Ascendant)
// ─────────────────────────────────────────────

export function getLagna(
  date: Date,
  latitude: number,
  observerLongitude: number
): LagnaInfo {
  const gastHours = SiderealTime(date);
  const lstDeg = normalizeDegrees(gastHours * 15 + observerLongitude);

  const lstRad = lstDeg * DEG2RAD;
  const oblRad = OBLIQUITY * DEG2RAD;
  const latRad = latitude * DEG2RAD;

  let asc =
    Math.atan2(
      -Math.cos(lstRad),
      Math.sin(lstRad) * Math.cos(oblRad) + Math.tan(latRad) * Math.sin(oblRad)
    ) * RAD2DEG;
  asc = normalizeDegrees(asc);
  if (normalizeDegrees(asc - lstDeg) > 180) asc = normalizeDegrees(asc + 180);

  const sidereal = normalizeDegrees(asc - getAyanamsa(date));
  return {
    longitude: sidereal,
    rashi: getRashi(sidereal),
    degree: sidereal % 30,
  };
}

// ─────────────────────────────────────────────
// Panchanga: instant values
// ─────────────────────────────────────────────

function tithiIndex(date: Date): number {
  const moon = getSiderealLongitude("moon", date);
  const sun = getSiderealLongitude("sun", date);
  return Math.floor(normalizeDegrees(moon - sun) / 12) % 30;
}

function yogaIndex(date: Date): number {
  const moon = getSiderealLongitude("moon", date);
  const sun = getSiderealLongitude("sun", date);
  return Math.floor(normalizeDegrees(moon + sun) / NAK_SPAN) % 27;
}

function karanaIndex(date: Date): number {
  const moon = getSiderealLongitude("moon", date);
  const sun = getSiderealLongitude("sun", date);
  return Math.floor(normalizeDegrees(moon - sun) / 6) % 60;
}

function nakshatraIndex(date: Date): number {
  return getNakshatra(getSiderealLongitude("moon", date)).index;
}

function tithiFromIndex(idx: number): TithiInfo {
  const paksha: TithiInfo["paksha"] = idx < 15 ? "shukla" : "krishna";
  const within = idx % 15;
  let name = TITHI_NAMES[within];
  if (idx === 29) name = { hi: "अमावस्या", en: "Amavasya" };
  return { index: idx, name: name.hi, nameEn: name.en, paksha };
}

function yogaFromIndex(idx: number): YogaInfo {
  const n = YOGA_NAMES[idx];
  return { index: idx, name: n.hi, nameEn: n.en };
}

function karanaFromIndex(idx: number): KaranaInfo {
  let name: { hi: string; en: string };
  if (idx === 0) name = FIXED_KARANAS[3];
  else if (idx >= 57) name = FIXED_KARANAS[idx - 57];
  else name = MOVABLE_KARANAS[(idx - 1) % 7];
  return { index: idx, name: name.hi, nameEn: name.en };
}

function nakshatraFromIndex(idx: number, pada: number = 1): NakshatraPosition {
  return { index: idx, pada };
}

export function getTithi(date: Date): TithiInfo {
  return tithiFromIndex(tithiIndex(date));
}
export function getYoga(date: Date): YogaInfo {
  return yogaFromIndex(yogaIndex(date));
}
export function getKarana(date: Date): KaranaInfo {
  return karanaFromIndex(karanaIndex(date));
}

// ─────────────────────────────────────────────
// Sunrise / Sunset / Moonrise / Moonset
// ─────────────────────────────────────────────

function searchRiseSet(
  body: Body,
  lat: number,
  lon: number,
  direction: number,
  searchStart: Date
): Date | null {
  const observer = new Observer(lat, lon, 0);
  const t = SearchRiseSet(body, observer, direction, searchStart, 1.5);
  return t ? t.date : null;
}

export function getSunriseSunset(
  date: Date,
  latitude: number = DELHI_LAT,
  longitude: number = DELHI_LON
): { sunrise: Date | null; sunset: Date | null } {
  // Start search from local midnight of given date
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  return {
    sunrise: searchRiseSet(Body.Sun, latitude, longitude, +1, start),
    sunset: searchRiseSet(Body.Sun, latitude, longitude, -1, start),
  };
}

export function getMoonRiseSet(
  date: Date,
  latitude: number = DELHI_LAT,
  longitude: number = DELHI_LON
): { moonrise: Date | null; moonset: Date | null } {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  return {
    moonrise: searchRiseSet(Body.Moon, latitude, longitude, +1, start),
    moonset: searchRiseSet(Body.Moon, latitude, longitude, -1, start),
  };
}

// ─────────────────────────────────────────────
// Forward transition search
// ─────────────────────────────────────────────

function findTransition(
  startDate: Date,
  startIndex: number,
  indexFn: (d: Date) => number,
  maxHours: number = 30,
  modulo: number
): Date {
  const startMs = startDate.getTime();
  const endMs = startMs + maxHours * 3600 * 1000;
  const STEP = 5 * 60 * 1000; // 5-minute coarse step

  let lastSame = startMs;
  let probe = startMs + STEP;
  while (probe < endMs) {
    if (indexFn(new Date(probe)) !== startIndex) {
      let lo = lastSame;
      let hi = probe;
      // binary refine to ~15-second precision
      while (hi - lo > 15000) {
        const mid = Math.floor((lo + hi) / 2);
        if (indexFn(new Date(mid)) === startIndex) lo = mid;
        else hi = mid;
      }
      return new Date(hi);
    }
    lastSame = probe;
    probe += STEP;
  }
  // Modulo just absorbs unused warnings
  void modulo;
  return new Date(endMs);
}

// ─────────────────────────────────────────────
// Full panchang at sunrise
// ─────────────────────────────────────────────

const RAHU_SLOT = [7, 1, 6, 4, 5, 3, 2];
const YAMAGANDA_SLOT = [4, 3, 2, 1, 0, 6, 5];
const GULIKA_SLOT = [6, 5, 4, 3, 2, 1, 0];

function dayPartRange(sunrise: Date, sunset: Date, slot: number): TimeRange {
  const part = (sunset.getTime() - sunrise.getTime()) / 8;
  return {
    start: new Date(sunrise.getTime() + part * slot),
    end: new Date(sunrise.getTime() + part * (slot + 1)),
  };
}

export function getFullPanchang(
  date: Date,
  latitude: number = DELHI_LAT,
  longitude: number = DELHI_LON
): FullPanchang {
  const { sunrise, sunset } = getSunriseSunset(date, latitude, longitude);
  const { moonrise, moonset } = getMoonRiseSet(date, latitude, longitude);

  // Reference instant for computing today's values: sunrise if available, else local midday
  const refDate =
    sunrise ??
    (() => {
      const d = new Date(date);
      d.setHours(6, 0, 0, 0);
      return d;
    })();

  // Tithi at sunrise + transition
  const tithiIdx = tithiIndex(refDate);
  const tithiEnd = findTransition(refDate, tithiIdx, tithiIndex, 30, 30);
  const tithi: PanchangElement<TithiInfo> = {
    current: tithiFromIndex(tithiIdx),
    next: tithiFromIndex((tithiIdx + 1) % 30),
    endTime: tithiEnd,
  };

  // Nakshatra at sunrise + transition (use indexFn that ignores pada)
  const nakIdx = nakshatraIndex(refDate);
  const padaAtSunrise = getNakshatra(getSiderealLongitude("moon", refDate)).pada;
  const nakEnd = findTransition(refDate, nakIdx, nakshatraIndex, 30, 27);
  const nakshatra: PanchangElement<NakshatraPosition> = {
    current: nakshatraFromIndex(nakIdx, padaAtSunrise),
    next: nakshatraFromIndex((nakIdx + 1) % 27, 1),
    endTime: nakEnd,
  };

  // Yoga
  const yogaIdx = yogaIndex(refDate);
  const yogaEnd = findTransition(refDate, yogaIdx, yogaIndex, 30, 27);
  const yoga: PanchangElement<YogaInfo> = {
    current: yogaFromIndex(yogaIdx),
    next: yogaFromIndex((yogaIdx + 1) % 27),
    endTime: yogaEnd,
  };

  // Karana
  const karanaIdx = karanaIndex(refDate);
  const karanaEnd = findTransition(refDate, karanaIdx, karanaIndex, 24, 60);
  const karana: PanchangElement<KaranaInfo> = {
    current: karanaFromIndex(karanaIdx),
    next: karanaFromIndex((karanaIdx + 1) % 60),
    endTime: karanaEnd,
  };

  const weekday = date.getDay();
  let rahuKaal: TimeRange | null = null;
  let yamaganda: TimeRange | null = null;
  let gulika: TimeRange | null = null;
  let abhijitMuhurta: TimeRange | null = null;
  let brahmaMuhurta: TimeRange | null = null;

  if (sunrise && sunset) {
    rahuKaal = dayPartRange(sunrise, sunset, RAHU_SLOT[weekday]);
    yamaganda = dayPartRange(sunrise, sunset, YAMAGANDA_SLOT[weekday]);
    gulika = dayPartRange(sunrise, sunset, GULIKA_SLOT[weekday]);

    const dayLen = sunset.getTime() - sunrise.getTime();
    const muhurta = dayLen / 15;
    abhijitMuhurta = {
      start: new Date(sunrise.getTime() + muhurta * 7),
      end: new Date(sunrise.getTime() + muhurta * 8),
    };
    brahmaMuhurta = {
      start: new Date(sunrise.getTime() - 96 * 60 * 1000),
      end: new Date(sunrise.getTime() - 48 * 60 * 1000),
    };
  }

  // Vikram Samvat = Gregorian + 57 (approx, switches in April)
  const month = date.getMonth();
  const year = date.getFullYear();
  const vikramSamvat = month >= 3 ? year + 57 : year + 56;
  const shakaSamvat = month >= 2 ? year - 78 : year - 79;

  return {
    date,
    sunrise,
    sunset,
    moonrise,
    moonset,
    tithi,
    nakshatra,
    yoga,
    karana,
    varaHi: VARA_HI[weekday],
    varaEn: VARA_EN[weekday],
    weekday,
    moonRashi: getMoonRashi(refDate),
    sunRashi: getSunRashi(refDate),
    rahuKaal,
    yamaganda,
    gulika,
    abhijitMuhurta,
    brahmaMuhurta,
    vikramSamvat,
    shakaSamvat,
  };
}

// ─────────────────────────────────────────────
// Vimshottari Mahadasha
// ─────────────────────────────────────────────

const VIMSHOTTARI_SEQUENCE: PlanetKey[] = [
  "ketu",
  "venus",
  "sun",
  "moon",
  "mars",
  "rahu",
  "jupiter",
  "saturn",
  "mercury",
];

const VIMSHOTTARI_YEARS: Record<PlanetKey, number> = {
  ketu: 7,
  venus: 20,
  sun: 6,
  moon: 10,
  mars: 7,
  rahu: 18,
  jupiter: 16,
  saturn: 19,
  mercury: 17,
};

export function getVimshottariMahadasha(
  birthDate: Date,
  asOf: Date = new Date()
): MahadashaInfo {
  const moonLon = getSiderealLongitude("moon", birthDate);
  const nakIdx = Math.floor(normalizeDegrees(moonLon) / NAK_SPAN) % 27;
  const degInNak = normalizeDegrees(moonLon) % NAK_SPAN;
  const fraction = degInNak / NAK_SPAN;

  let seqIdx = nakIdx % 9;
  let lord = VIMSHOTTARI_SEQUENCE[seqIdx];
  let totalYears = VIMSHOTTARI_YEARS[lord] * (1 - fraction);
  let start = birthDate;
  let end = new Date(start.getTime() + totalYears * YEAR_MS);

  while (asOf.getTime() > end.getTime()) {
    seqIdx = (seqIdx + 1) % 9;
    lord = VIMSHOTTARI_SEQUENCE[seqIdx];
    totalYears = VIMSHOTTARI_YEARS[lord];
    start = end;
    end = new Date(start.getTime() + totalYears * YEAR_MS);
  }

  const remainingYears = (end.getTime() - asOf.getTime()) / YEAR_MS;
  return { lord, start, end, remainingYears, totalYears };
}

// ─────────────────────────────────────────────
// Birth chart
// ─────────────────────────────────────────────

export function getBirthChart(
  date: Date,
  latitude: number = DELHI_LAT,
  longitude: number = DELHI_LON
): BirthChart {
  const lagna = getLagna(date, latitude, longitude);
  const planets = getAllPlanetPositions(date);

  const houses: ChartHouse[] = [];
  for (let h = 1; h <= 12; h++) {
    const rashiIdx = (lagna.rashi + h - 1) % 12;
    houses.push({
      houseNumber: h,
      rashiNumber: rashiIdx + 1,
      planets: planets
        .filter((p) => p.rashi === rashiIdx)
        .map((p) => ({
          planet: p.planet,
          rashi: p.rashi,
          degree: p.rashiDegree,
          nakshatra: p.nakshatra,
          pada: p.pada,
          retrograde: p.isRetrograde,
        })),
    });
  }

  const moonLon = getSiderealLongitude("moon", date);
  const moonNak = getNakshatra(moonLon);
  const moonRashi = getRashi(moonLon);
  const sunRashi = getSunRashi(date);
  const mars = planets.find((p) => p.planet === "mars")!;
  const marsHouse = ((mars.rashi - moonRashi + 12) % 12) + 1;

  return {
    date,
    lagnaRashi: lagna.rashi,
    lagnaDegree: lagna.degree,
    moonRashi,
    moonNakshatra: moonNak,
    moonLongitude: moonLon,
    sunRashi,
    planets,
    houses,
    mahadasha: getVimshottariMahadasha(date),
    marsHouse,
  };
}

// ─────────────────────────────────────────────
// Formatting helpers
// ─────────────────────────────────────────────

const DEVNAGARI_DIGITS = "०१२३४५६७८९";
const HI_MONTHS = [
  "जनवरी",
  "फ़रवरी",
  "मार्च",
  "अप्रैल",
  "मई",
  "जून",
  "जुलाई",
  "अगस्त",
  "सितंबर",
  "अक्टूबर",
  "नवंबर",
  "दिसंबर",
];

export function toDevanagariNumeral(n: number): string {
  return n
    .toString()
    .split("")
    .map((c) => (/[0-9]/.test(c) ? DEVNAGARI_DIGITS[+c] : c))
    .join("");
}

export function formatDateHi(d: Date): string {
  return `${toDevanagariNumeral(d.getDate())} ${HI_MONTHS[d.getMonth()]} ${toDevanagariNumeral(d.getFullYear())}, ${VARA_HI[d.getDay()]}`;
}

export function formatDateEn(d: Date): string {
  return d.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatTime12(d: Date | null): string {
  if (!d) return "—";
  const h = d.getHours();
  const m = d.getMinutes();
  const hh = h % 12 === 0 ? 12 : h % 12;
  const mm = m.toString().padStart(2, "0");
  const ap = h < 12 ? "AM" : "PM";
  return `${hh}:${mm} ${ap}`;
}

export function formatTimeRange(r: TimeRange | null): string {
  if (!r) return "—";
  return `${formatTime12(r.start)} – ${formatTime12(r.end)}`;
}
