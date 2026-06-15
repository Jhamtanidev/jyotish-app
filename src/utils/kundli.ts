import { findCity, DEFAULT_CITY } from "../data/cities";
import {
  getAllPlanetPositions,
  getLagna,
  getMoonNakshatra,
  getMoonRashi,
  getSiderealLongitude,
  getSunRashi,
  type PlanetPosition,
} from "./vedic";

export interface BirthDetails {
  name: string;
  dateOfBirth: string; // YYYY-MM-DD
  timeOfBirth: string; // HH:mm
  placeOfBirth: string;
}

export interface KundliData {
  rashi: string;            // Moon's rashi key (Mesha, Vrishabha, ...)
  rashiIndex: number;       // 0..11
  nakshatra: string;
  nakshatraIndex: number;   // 0..26
  nakshatraPada: number;    // 1..4
  sunRashi: string;
  sunRashiIndex: number;
  lagnaRashi: string;
  lagnaRashiIndex: number;
  lagnaDegree: number;
  moonLongitude: number;    // sidereal degrees
  planets: PlanetPosition[];
  marsHouse: number;        // 1..12 from Moon, for manglik check
  birthDate: Date;
  city: { name: string; nameHi: string; lat: number; lon: number };
}

export const RASHIS = [
  "Mesha",
  "Vrishabha",
  "Mithuna",
  "Karka",
  "Simha",
  "Kanya",
  "Tula",
  "Vrishchika",
  "Dhanu",
  "Makara",
  "Kumbha",
  "Meena",
] as const;

export const NAKSHATRAS = [
  "Ashwini",
  "Bharani",
  "Krittika",
  "Rohini",
  "Mrigashira",
  "Ardra",
  "Punarvasu",
  "Pushya",
  "Ashlesha",
  "Magha",
  "Purva Phalguni",
  "Uttara Phalguni",
  "Hasta",
  "Chitra",
  "Swati",
  "Vishakha",
  "Anuradha",
  "Jyeshtha",
  "Mula",
  "Purva Ashadha",
  "Uttara Ashadha",
  "Shravana",
  "Dhanishta",
  "Shatabhisha",
  "Purva Bhadrapada",
  "Uttara Bhadrapada",
  "Revati",
] as const;

function parseBirthDate(dob: string, tob: string): Date {
  // dob: YYYY-MM-DD, tob: HH:mm — interpreted as local time
  const [y, m, d] = dob.split("-").map(Number);
  const [h, mi] = tob.split(":").map(Number);
  return new Date(y, (m || 1) - 1, d || 1, h || 0, mi || 0, 0);
}

export function generateKundli(details: BirthDetails): KundliData {
  const date = parseBirthDate(details.dateOfBirth, details.timeOfBirth);
  const city = findCity(details.placeOfBirth) ?? DEFAULT_CITY;

  const moonLon = getSiderealLongitude("moon", date);
  const moonRashi = getMoonRashi(date);
  const nak = getMoonNakshatra(date);
  const sunRashi = getSunRashi(date);
  const lagna = getLagna(date, city.lat, city.lon);
  const planets = getAllPlanetPositions(date);

  // Manglik: Mars house from Moon = ((mars_rashi - moon_rashi + 12) % 12) + 1
  const mars = planets.find((p) => p.planet === "mars")!;
  const marsHouse = ((mars.rashi - moonRashi + 12) % 12) + 1;

  return {
    rashi: RASHIS[moonRashi],
    rashiIndex: moonRashi,
    nakshatra: NAKSHATRAS[nak.index],
    nakshatraIndex: nak.index,
    nakshatraPada: nak.pada,
    sunRashi: RASHIS[sunRashi],
    sunRashiIndex: sunRashi,
    lagnaRashi: RASHIS[lagna.rashi],
    lagnaRashiIndex: lagna.rashi,
    lagnaDegree: lagna.degree,
    moonLongitude: moonLon,
    planets,
    marsHouse,
    birthDate: date,
    city: { name: city.name, nameHi: city.nameHi, lat: city.lat, lon: city.lon },
  };
}

// Compute house (1..12) of a planet relative to lagna
export function houseFromLagna(planetRashi: number, lagnaRashi: number): number {
  return ((planetRashi - lagnaRashi + 12) % 12) + 1;
}

export function getDayOfYear(date: Date): number {
  return Math.floor(
    (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000
  );
}
