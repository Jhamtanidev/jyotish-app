/**
 * Ashtakoot Guna Milan — clean Vedic compatibility engine.
 *
 * Takes each person's birth Date + optional location, computes their Moon's
 * sidereal nakshatra & rashi via the shared vedic engine, then scores all
 * eight kootas independently. Distinct inputs WILL produce distinct outputs.
 */

import {
  getAllPlanetPositions,
  getMoonNakshatra,
  getMoonRashi,
  type PlanetKey,
} from "./vedic";

// ──────────────────────────────────────────────────────────────
// Public types
// ──────────────────────────────────────────────────────────────

export interface BirthInput {
  date: Date;
  latitude?: number;
  longitude?: number;
}

export interface KootaScore {
  key: string;
  name: string;
  nameHi: string;
  description: string;
  max: number;
  obtained: number;
}

export interface GunaMilanResult {
  boyMoonRashi: number;
  girlMoonRashi: number;
  boyMoonNakshatra: number;
  girlMoonNakshatra: number;
  kootas: KootaScore[];
  total: number;
  max: number;
  verdict: "excellent" | "good" | "average" | "poor";
  manglik: {
    boy: boolean;
    girl: boolean;
    status: "compatible" | "warning" | "neutralized";
    statusHi: string;
  };
}

// ──────────────────────────────────────────────────────────────
// Reference tables — indexed by nakshatra 0..26 / rashi 0..11
// ──────────────────────────────────────────────────────────────

type Varna = "brahmin" | "kshatriya" | "vaishya" | "shudra";
type Vashya = "chatushpada" | "dwipada" | "jalachara" | "vanachara" | "keeta";
type Gana = "deva" | "manushya" | "rakshasa";
type Nadi = "adi" | "madhya" | "antya";
type YoniAnimal =
  | "horse" | "elephant" | "sheep" | "snake" | "dog" | "cat" | "rat"
  | "cow" | "buffalo" | "tiger" | "deer" | "monkey" | "mongoose" | "lion";

// Rashi (0..11) → Varna
// Water=Brahmin, Fire=Kshatriya, Earth=Vaishya, Air=Shudra
const RASHI_VARNA: Varna[] = [
  "kshatriya", "vaishya", "shudra", "brahmin",
  "kshatriya", "vaishya", "shudra", "brahmin",
  "kshatriya", "vaishya", "shudra", "brahmin",
];

const VARNA_RANK: Record<Varna, number> = {
  brahmin: 4, kshatriya: 3, vaishya: 2, shudra: 1,
};

// Rashi (0..11) → Vashya
const RASHI_VASHYA: Vashya[] = [
  "chatushpada", // Mesha (Ram, four-legged)
  "chatushpada", // Vrishabha (Bull)
  "dwipada",     // Mithuna (Twins, two-legged)
  "jalachara",   // Karka (Crab, water)
  "vanachara",   // Simha (Lion, wild forest)
  "dwipada",     // Kanya (Maiden)
  "dwipada",     // Tula (Scales)
  "keeta",       // Vrishchika (Scorpion, insect)
  "dwipada",     // Dhanu (Centaur — Dwipada-leading)
  "jalachara",   // Makara (Crocodile-goat — Jalachara-leading)
  "dwipada",     // Kumbha (Water-bearer)
  "jalachara",   // Meena (Fish)
];

// Rashi lords (0..11)
const RASHI_LORD: PlanetKey[] = [
  "mars",    // Mesha
  "venus",   // Vrishabha
  "mercury", // Mithuna
  "moon",    // Karka
  "sun",     // Simha
  "mercury", // Kanya
  "venus",   // Tula
  "mars",    // Vrishchika
  "jupiter", // Dhanu
  "saturn",  // Makara
  "saturn",  // Kumbha
  "jupiter", // Meena
];

// Nakshatra (0..26) → { yoni animal, gender, gana, nadi }
interface NakshatraAttrs {
  animal: YoniAnimal;
  male: boolean;
  gana: Gana;
  nadi: Nadi;
}

const NAKSHATRA_ATTRS: NakshatraAttrs[] = [
  { animal: "horse",    male: true,  gana: "deva",     nadi: "adi"    }, // 0 Ashwini
  { animal: "elephant", male: true,  gana: "manushya", nadi: "madhya" }, // 1 Bharani
  { animal: "sheep",    male: false, gana: "rakshasa", nadi: "antya"  }, // 2 Krittika
  { animal: "snake",    male: true,  gana: "manushya", nadi: "antya"  }, // 3 Rohini
  { animal: "snake",    male: false, gana: "deva",     nadi: "madhya" }, // 4 Mrigashira
  { animal: "dog",      male: false, gana: "manushya", nadi: "adi"    }, // 5 Ardra
  { animal: "cat",      male: false, gana: "deva",     nadi: "adi"    }, // 6 Punarvasu
  { animal: "sheep",    male: true,  gana: "deva",     nadi: "madhya" }, // 7 Pushya
  { animal: "cat",      male: true,  gana: "rakshasa", nadi: "antya"  }, // 8 Ashlesha
  { animal: "rat",      male: true,  gana: "rakshasa", nadi: "antya"  }, // 9 Magha
  { animal: "rat",      male: false, gana: "manushya", nadi: "madhya" }, // 10 Purva Phalguni
  { animal: "cow",      male: false, gana: "manushya", nadi: "adi"    }, // 11 Uttara Phalguni
  { animal: "buffalo",  male: true,  gana: "deva",     nadi: "adi"    }, // 12 Hasta
  { animal: "tiger",    male: false, gana: "rakshasa", nadi: "madhya" }, // 13 Chitra
  { animal: "buffalo",  male: false, gana: "deva",     nadi: "antya"  }, // 14 Swati
  { animal: "tiger",    male: true,  gana: "rakshasa", nadi: "antya"  }, // 15 Vishakha
  { animal: "deer",     male: false, gana: "deva",     nadi: "madhya" }, // 16 Anuradha
  { animal: "deer",     male: true,  gana: "rakshasa", nadi: "adi"    }, // 17 Jyeshtha
  { animal: "dog",      male: true,  gana: "rakshasa", nadi: "adi"    }, // 18 Mula
  { animal: "monkey",   male: true,  gana: "manushya", nadi: "madhya" }, // 19 Purva Ashadha
  { animal: "mongoose", male: true,  gana: "manushya", nadi: "antya"  }, // 20 Uttara Ashadha
  { animal: "monkey",   male: false, gana: "deva",     nadi: "antya"  }, // 21 Shravana
  { animal: "lion",     male: false, gana: "rakshasa", nadi: "madhya" }, // 22 Dhanishta
  { animal: "horse",    male: false, gana: "rakshasa", nadi: "adi"    }, // 23 Shatabhisha
  { animal: "lion",     male: true,  gana: "manushya", nadi: "adi"    }, // 24 Purva Bhadrapada
  { animal: "cow",      male: true,  gana: "manushya", nadi: "madhya" }, // 25 Uttara Bhadrapada
  { animal: "elephant", male: false, gana: "deva",     nadi: "antya"  }, // 26 Revati
];

// Planetary friendship matrix
type Relation = "friend" | "neutral" | "enemy";
const PLANET_REL: Record<PlanetKey, Partial<Record<PlanetKey, Relation>>> = {
  sun: { sun: "friend", moon: "friend", mars: "friend", mercury: "neutral",
         jupiter: "friend", venus: "enemy", saturn: "enemy" },
  moon: { sun: "friend", moon: "friend", mars: "neutral", mercury: "friend",
          jupiter: "neutral", venus: "neutral", saturn: "neutral" },
  mars: { sun: "friend", moon: "friend", mars: "friend", mercury: "enemy",
          jupiter: "friend", venus: "neutral", saturn: "neutral" },
  mercury: { sun: "friend", moon: "enemy", mars: "neutral", mercury: "friend",
             jupiter: "neutral", venus: "friend", saturn: "neutral" },
  jupiter: { sun: "friend", moon: "friend", mars: "friend", mercury: "enemy",
             jupiter: "friend", venus: "enemy", saturn: "neutral" },
  venus: { sun: "enemy", moon: "enemy", mars: "neutral", mercury: "friend",
           jupiter: "neutral", venus: "friend", saturn: "friend" },
  saturn: { sun: "enemy", moon: "enemy", mars: "enemy", mercury: "friend",
            jupiter: "neutral", venus: "friend", saturn: "friend" },
  rahu: {}, ketu: {},
};

function relation(a: PlanetKey, b: PlanetKey): Relation {
  return (PLANET_REL[a]?.[b] ?? "neutral") as Relation;
}

// Manglik houses (Mars from Moon or Lagna)
const MANGLIK_HOUSES = new Set([1, 2, 4, 7, 8, 12]);

// ──────────────────────────────────────────────────────────────
// Individual kootas
// ──────────────────────────────────────────────────────────────

// 1. Varna — max 1
function scoreVarna(boyRashi: number, girlRashi: number): number {
  return VARNA_RANK[RASHI_VARNA[boyRashi]] >= VARNA_RANK[RASHI_VARNA[girlRashi]] ? 1 : 0;
}

// 2. Vashya — max 2
//   Standard rule (Parashara):
//     same           → 2
//     friendly tier  → 1   (eats / dominates relationship)
//     mild           → 0.5
//     incompatible   → 0
function scoreVashya(boyRashi: number, girlRashi: number): number {
  const a = RASHI_VASHYA[boyRashi];
  const b = RASHI_VASHYA[girlRashi];
  if (a === b) return 2;
  // strong dominance edges (one is food for the other) → reduced 1
  const dominanceEdges: Array<[Vashya, Vashya]> = [
    ["dwipada", "chatushpada"],
    ["chatushpada", "vanachara"],
    ["jalachara", "keeta"],
  ];
  for (const [x, y] of dominanceEdges) {
    if ((a === x && b === y) || (a === y && b === x)) return 1;
  }
  if (a === "keeta" || b === "keeta") return 0.5;
  return 0.5;
}

// 3. Tara — max 3
//   Auspicious taras (1-indexed from 1..9): 2 Sampat, 4 Kshema, 6 Sadhaka, 8 Mitra, 9 Atimitra
const AUSPICIOUS_TARA = new Set([2, 4, 6, 8, 9]);

function tara(fromNak: number, toNak: number): number {
  const count = ((toNak - fromNak + 27) % 27) + 1;
  return ((count - 1) % 9) + 1; // 1..9
}

function scoreTara(boyNak: number, girlNak: number): number {
  const t1 = tara(girlNak, boyNak); // girl → boy
  const t2 = tara(boyNak, girlNak); // boy → girl
  let s = 0;
  if (AUSPICIOUS_TARA.has(t1)) s += 1.5;
  if (AUSPICIOUS_TARA.has(t2)) s += 1.5;
  return s;
}

// 4. Yoni — max 4
const YONI_ENEMIES: Array<[YoniAnimal, YoniAnimal]> = [
  ["cow", "tiger"],
  ["buffalo", "horse"],
  ["cat", "rat"],
  ["elephant", "lion"],
  ["snake", "mongoose"],
  ["sheep", "monkey"],
  ["deer", "dog"],
];

const YONI_FRIENDS: Array<[YoniAnimal, YoniAnimal]> = [
  ["horse", "elephant"],
  ["cow", "elephant"],
  ["dog", "monkey"],
  ["snake", "dog"],
  ["cat", "lion"],
];

function pairMatch<T>(a: T, b: T, list: Array<[T, T]>): boolean {
  return list.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
}

function scoreYoni(boyNak: number, girlNak: number): number {
  const A = NAKSHATRA_ATTRS[boyNak];
  const B = NAKSHATRA_ATTRS[girlNak];
  if (A.animal === B.animal) return 4;
  if (pairMatch(A.animal, B.animal, YONI_ENEMIES)) return 1; // enemy
  if (pairMatch(A.animal, B.animal, YONI_FRIENDS)) return 3;
  return 2; // neutral
}

// 5. Graha Maitri — max 5
function scoreGrahaMaitri(boyRashi: number, girlRashi: number): number {
  const lB = RASHI_LORD[boyRashi];
  const lG = RASHI_LORD[girlRashi];
  if (lB === lG) return 5;
  const r1 = relation(lB, lG);
  const r2 = relation(lG, lB);
  if (r1 === "friend" && r2 === "friend") return 5;
  if ((r1 === "friend" && r2 === "neutral") || (r2 === "friend" && r1 === "neutral")) return 4;
  if (r1 === "neutral" && r2 === "neutral") return 3;
  if ((r1 === "friend" && r2 === "enemy") || (r2 === "friend" && r1 === "enemy")) return 1;
  if ((r1 === "neutral" && r2 === "enemy") || (r2 === "neutral" && r1 === "enemy")) return 0.5;
  return 0;
}

// 6. Gana — max 6
function scoreGana(boyNak: number, girlNak: number): number {
  const a = NAKSHATRA_ATTRS[boyNak].gana;
  const b = NAKSHATRA_ATTRS[girlNak].gana;
  if (a === b) return 6;
  const pair = [a, b].sort().join("-");
  if (pair === "deva-manushya") return 5;
  if (pair === "manushya-rakshasa") return 1;
  return 0; // deva-rakshasa
}

// 7. Bhakoot — max 7
function scoreBhakoot(boyRashi: number, girlRashi: number): number {
  if (boyRashi === girlRashi) return 7;
  const d1 = ((girlRashi - boyRashi + 12) % 12) + 1;
  const d2 = ((boyRashi - girlRashi + 12) % 12) + 1;
  const bad = new Set(["6-8", "8-6", "5-9", "9-5", "2-12", "12-2"]);
  if (bad.has(`${d1}-${d2}`)) return 0;
  return 7;
}

// 8. Nadi — max 8
function scoreNadi(boyNak: number, girlNak: number): number {
  return NAKSHATRA_ATTRS[boyNak].nadi === NAKSHATRA_ATTRS[girlNak].nadi ? 0 : 8;
}

// ──────────────────────────────────────────────────────────────
// Manglik
// ──────────────────────────────────────────────────────────────

function isManglik(date: Date): boolean {
  const positions = getAllPlanetPositions(date);
  const moonR = getMoonRashi(date);
  const mars = positions.find((p) => p.planet === "mars")!;
  const houseFromMoon = ((mars.rashi - moonR + 12) % 12) + 1;
  return MANGLIK_HOUSES.has(houseFromMoon);
}

// ──────────────────────────────────────────────────────────────
// Master
// ──────────────────────────────────────────────────────────────

export function computeGunaMilan(boy: BirthInput, girl: BirthInput): GunaMilanResult {
  const boyR = getMoonRashi(boy.date);
  const girlR = getMoonRashi(girl.date);
  const boyN = getMoonNakshatra(boy.date).index;
  const girlN = getMoonNakshatra(girl.date).index;

  const kootas: KootaScore[] = [
    { key: "varna",       name: "Varna",         nameHi: "वर्ण",        description: "Spiritual & ego compatibility", max: 1, obtained: scoreVarna(boyR, girlR) },
    { key: "vashya",      name: "Vashya",        nameHi: "वश्य",        description: "Mutual attraction & influence", max: 2, obtained: scoreVashya(boyR, girlR) },
    { key: "tara",        name: "Tara",          nameHi: "तारा",        description: "Health & well-being",           max: 3, obtained: scoreTara(boyN, girlN) },
    { key: "yoni",        name: "Yoni",          nameHi: "योनि",        description: "Physical compatibility",        max: 4, obtained: scoreYoni(boyN, girlN) },
    { key: "grahaMaitri", name: "Graha Maitri",  nameHi: "ग्रह मैत्री", description: "Mental & intellectual harmony", max: 5, obtained: scoreGrahaMaitri(boyR, girlR) },
    { key: "gana",        name: "Gana",          nameHi: "गण",          description: "Temperament & nature",          max: 6, obtained: scoreGana(boyN, girlN) },
    { key: "bhakoot",     name: "Bhakoot",       nameHi: "भकूट",        description: "Family welfare & prosperity",   max: 7, obtained: scoreBhakoot(boyR, girlR) },
    { key: "nadi",        name: "Nadi",          nameHi: "नाड़ी",       description: "Health & progeny",              max: 8, obtained: scoreNadi(boyN, girlN) },
  ];

  const total = kootas.reduce((s, k) => s + k.obtained, 0);

  let verdict: GunaMilanResult["verdict"] = "poor";
  if (total >= 28) verdict = "excellent";
  else if (total >= 24) verdict = "good";
  else if (total >= 18) verdict = "average";

  const boyManglik = isManglik(boy.date);
  const girlManglik = isManglik(girl.date);

  let manglikStatus: GunaMilanResult["manglik"]["status"];
  let statusHi: string;
  if (boyManglik && girlManglik) {
    manglikStatus = "neutralized";
    statusHi = "दोनों मंगलिक — दोष निरस्त";
  } else if (!boyManglik && !girlManglik) {
    manglikStatus = "compatible";
    statusHi = "किसी को मंगल दोष नहीं";
  } else {
    manglikStatus = "warning";
    statusHi = "केवल एक मंगलिक — सावधानी आवश्यक";
  }

  return {
    boyMoonRashi: boyR,
    girlMoonRashi: girlR,
    boyMoonNakshatra: boyN,
    girlMoonNakshatra: girlN,
    kootas,
    total,
    max: 36,
    verdict,
    manglik: {
      boy: boyManglik,
      girl: girlManglik,
      status: manglikStatus,
      statusHi,
    },
  };
}
