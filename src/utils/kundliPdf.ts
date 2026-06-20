import { Platform } from "react-native";

import { NAKSHATRAS as NAK_DATA } from "../data/nakshatraData";
import { RASHIS } from "../data/rashiData";
import {
  PLANET_NAMES,
  type BirthChart,
  type PlanetKey,
} from "./vedic";

// ──────────────────────────────────────────────────────────────
// Inline SVG North Indian chart (mirrors NorthIndianChart.tsx)
// ──────────────────────────────────────────────────────────────

const PLANET_ABBR_HI: Record<PlanetKey, string> = {
  sun: "सू", moon: "चं", mars: "मं", mercury: "बु", jupiter: "गु",
  venus: "शु", saturn: "श", rahu: "रा", ketu: "के",
};
const PLANET_ABBR_EN: Record<PlanetKey, string> = {
  sun: "Su", moon: "Mo", mars: "Ma", mercury: "Me", jupiter: "Ju",
  venus: "Ve", saturn: "Sa", rahu: "Ra", ketu: "Ke",
};

const HOUSE_CENTROIDS: Record<number, { x: number; y: number }> = {
  1:  { x: 0.50, y: 0.22 },
  2:  { x: 0.25, y: 0.10 },
  3:  { x: 0.10, y: 0.25 },
  4:  { x: 0.22, y: 0.50 },
  5:  { x: 0.10, y: 0.75 },
  6:  { x: 0.25, y: 0.90 },
  7:  { x: 0.50, y: 0.78 },
  8:  { x: 0.75, y: 0.90 },
  9:  { x: 0.90, y: 0.75 },
  10: { x: 0.78, y: 0.50 },
  11: { x: 0.90, y: 0.25 },
  12: { x: 0.75, y: 0.10 },
};
const RASHI_OFFSET: Record<number, { dx: number; dy: number }> = {
  1: { dx: 0, dy: -0.07 }, 2: { dx: 0, dy: -0.04 }, 3: { dx: -0.04, dy: 0 },
  4: { dx: -0.07, dy: 0 }, 5: { dx: -0.04, dy: 0 }, 6: { dx: 0, dy: 0.04 },
  7: { dx: 0, dy: 0.07 }, 8: { dx: 0, dy: 0.04 }, 9: { dx: 0.04, dy: 0 },
  10: { dx: 0.07, dy: 0 }, 11: { dx: 0.04, dy: 0 }, 12: { dx: 0, dy: -0.04 },
};

function chartSvg(chart: BirthChart, hindi: boolean, size = 380): string {
  const S = size;
  const abbr = hindi ? PLANET_ABBR_HI : PLANET_ABBR_EN;
  const planetFont = Math.max(11, Math.round(S * 0.040));
  const rashiFont = Math.max(10, Math.round(S * 0.034));

  const lines = [
    `<rect x="1" y="1" width="${S - 2}" height="${S - 2}" fill="#FFFAEF" stroke="#FF6B00" stroke-width="2.5"/>`,
    `<line x1="0" y1="0" x2="${S}" y2="${S}" stroke="#FF6B00" stroke-width="1.5"/>`,
    `<line x1="${S}" y1="0" x2="0" y2="${S}" stroke="#FF6B00" stroke-width="1.5"/>`,
    `<line x1="${S / 2}" y1="0" x2="${S}" y2="${S / 2}" stroke="#FF6B00" stroke-width="1.5"/>`,
    `<line x1="${S}" y1="${S / 2}" x2="${S / 2}" y2="${S}" stroke="#FF6B00" stroke-width="1.5"/>`,
    `<line x1="${S / 2}" y1="${S}" x2="0" y2="${S / 2}" stroke="#FF6B00" stroke-width="1.5"/>`,
    `<line x1="0" y1="${S / 2}" x2="${S / 2}" y2="0" stroke="#FF6B00" stroke-width="1.5"/>`,
  ];

  for (const h of chart.houses) {
    const c = HOUSE_CENTROIDS[h.houseNumber];
    const ro = RASHI_OFFSET[h.houseNumber];
    const cx = c.x * S;
    const cy = c.y * S;
    lines.push(
      `<text x="${(cx + ro.dx * S).toFixed(1)}" y="${(cy + ro.dy * S).toFixed(1)}" fill="#A0856A" font-size="${rashiFont}" font-weight="700" text-anchor="middle">${h.rashiNumber}</text>`
    );
    const planets = h.planets;
    const cols = planets.length <= 2 ? planets.length : Math.min(3, planets.length);
    planets.forEach((p, idx) => {
      const col = idx % (cols || 1);
      const row = Math.floor(idx / (cols || 1));
      const gap = S * 0.045;
      const px = cx + (col - (cols - 1) / 2) * gap;
      const py = cy + planetFont * 0.5 + row * planetFont * 1.15;
      const color = p.retrograde ? "#D14444" : "#1A0A00";
      const r = p.retrograde ? "ᴿ" : "";
      lines.push(
        `<text x="${px.toFixed(1)}" y="${py.toFixed(1)}" fill="${color}" font-size="${planetFont}" font-weight="700" text-anchor="middle">${abbr[p.planet]}${r}</text>`
      );
    });
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">${lines.join("")}</svg>`;
}

// ──────────────────────────────────────────────────────────────
// HTML escaping
// ──────────────────────────────────────────────────────────────

function esc(s: string): string {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ──────────────────────────────────────────────────────────────
// HTML composition
// ──────────────────────────────────────────────────────────────

export interface PdfPerson {
  name: string;
  dob: string;
  tob: string;
  place: string;
}

function buildHtml(chart: BirthChart, person: PdfPerson, hindi: boolean): string {
  const lagna = RASHIS[chart.lagnaRashi];
  const moonR = RASHIS[chart.moonRashi];
  const sunR = RASHIS[chart.sunRashi];
  const nak = NAK_DATA[chart.moonNakshatra.index];
  const planet = PLANET_NAMES[chart.mahadasha.lord];

  const heading = (en: string, hi: string) => (hindi ? hi : en);
  const planetName = (k: PlanetKey) => (hindi ? PLANET_NAMES[k].hi : PLANET_NAMES[k].en);
  const rashiName = (i: number) => (hindi ? RASHIS[i].nameHi : RASHIS[i].nameEn);
  const nakName = (i: number) => (hindi ? NAK_DATA[i].nameHi : NAK_DATA[i].nameEn);

  const generated = new Date().toLocaleString(hindi ? "hi-IN" : "en-IN", {
    day: "numeric", month: "short", year: "numeric",
    hour: "numeric", minute: "2-digit",
  });

  const planetRows = chart.planets
    .map((p) => {
      const h = ((p.rashi - chart.lagnaRashi + 12) % 12) + 1;
      return `<tr>
        <td>${esc(planetName(p.planet))}${p.isRetrograde ? `<span class="retro"> ${hindi ? "वक्री" : "R"}</span>` : ""}</td>
        <td>${esc(rashiName(p.rashi))}</td>
        <td class="num">${p.rashiDegree.toFixed(2)}°</td>
        <td class="num">${h}</td>
        <td>${esc(nakName(p.nakshatra))} · ${p.pada}</td>
      </tr>`;
    })
    .join("");

  const svg = chartSvg(chart, hindi, 380);

  return `<!doctype html>
<html lang="${hindi ? "hi" : "en"}">
<head>
  <meta charset="utf-8" />
  <title>${esc(person.name)} — ${heading("Birth Chart", "जन्म कुंडली")}</title>
  <style>
    @page { size: A4; margin: 18mm 14mm; }
    * { box-sizing: border-box; }
    html, body {
      margin: 0; padding: 0;
      font-family: -apple-system, "Segoe UI", "Noto Sans Devanagari", "Noto Sans", Roboto, sans-serif;
      color: #1A0A00;
      font-size: 12pt;
      line-height: 1.45;
    }
    .banner {
      background: linear-gradient(135deg, #FF9942 0%, #FF6B00 60%, #B73E00 100%);
      color: #FFF;
      padding: 18px 22px;
      border-radius: 14px;
      margin-bottom: 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .banner h1 { font-size: 22pt; margin: 0; letter-spacing: 0.4px; }
    .banner .sub { opacity: 0.92; font-size: 11pt; margin-top: 2px; }
    .om { font-size: 36pt; line-height: 1; }
    .person {
      background: #FFF8EE;
      border: 1px solid #F0DCC8;
      border-radius: 10px;
      padding: 12px 16px;
      margin-bottom: 16px;
    }
    .person h2 { font-size: 16pt; margin: 0 0 6px 0; color: #8B2500; }
    .person .meta { font-size: 11pt; color: #5C4633; }
    .row { display: flex; gap: 16px; margin-bottom: 16px; }
    .chart-col { flex: 0 0 auto; }
    .summary-col { flex: 1; }
    .pillars { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; margin-bottom: 10px; }
    .pillar {
      background: #FFFAEF;
      border: 1px solid #F0DCC8;
      border-radius: 8px;
      padding: 8px 10px;
      text-align: center;
    }
    .pillar .label { font-size: 9pt; color: #A0856A; margin-bottom: 2px; }
    .pillar .val { font-size: 12pt; font-weight: 700; }
    .meta-card {
      background: #FFFFFF;
      border: 1px solid #F0DCC8;
      border-radius: 10px;
      padding: 10px 14px;
      margin-bottom: 10px;
    }
    .meta-card h3 { font-size: 11pt; margin: 0 0 6px 0; color: #8B2500; }
    .meta-card .v { font-size: 12pt; font-weight: 600; }
    .meta-card .x { font-size: 10pt; color: #5C4633; margin-top: 3px; }
    .mahadasha {
      background: #FFF8EE;
      border-left: 4px solid #FF6B00;
      border-radius: 6px;
      padding: 12px 14px;
      margin-bottom: 16px;
    }
    .mahadasha .title { font-size: 11pt; color: #8B2500; margin-bottom: 4px; }
    .mahadasha .lord { font-size: 18pt; font-weight: 700; }
    .mahadasha .when { font-size: 10pt; color: #5C4633; margin-top: 4px; }
    table.planets {
      width: 100%;
      border-collapse: collapse;
      margin-top: 6px;
      font-size: 10.5pt;
    }
    table.planets th {
      background: #FFF3E0;
      text-align: left;
      padding: 8px 10px;
      border-bottom: 2px solid #FF6B00;
      color: #8B2500;
      font-size: 10pt;
    }
    table.planets td {
      padding: 7px 10px;
      border-bottom: 1px solid #F0DCC8;
    }
    table.planets td.num { text-align: right; font-variant-numeric: tabular-nums; }
    .retro { color: #D14444; font-weight: 700; }
    h2.section {
      font-size: 13pt;
      color: #8B2500;
      border-bottom: 2px solid #FF6B00;
      padding-bottom: 4px;
      margin: 18px 0 8px 0;
    }
    .footer {
      margin-top: 22px;
      padding-top: 10px;
      border-top: 1px dashed #F0DCC8;
      font-size: 9pt;
      color: #A0856A;
      text-align: center;
      line-height: 1.5;
    }
    .chart-wrap {
      display: inline-block;
      background: #FFFAEF;
      border: 1px solid #F0DCC8;
      border-radius: 12px;
      padding: 6px;
    }
  </style>
</head>
<body>
  <div class="banner">
    <div>
      <h1>${heading("Aapka Jyotish", "आपका ज्योतिष")}</h1>
      <div class="sub">${heading("Birth Chart (Janma Kundli)", "जन्म कुंडली")}</div>
    </div>
    <div class="om">🕉️</div>
  </div>

  <div class="person">
    <h2>${esc(person.name) || heading("Subject", "जातक")}</h2>
    <div class="meta">
      🎂 ${esc(person.dob)} &nbsp;·&nbsp; ${esc(person.tob)} IST &nbsp;·&nbsp; 📍 ${esc(person.place)}
    </div>
  </div>

  <h2 class="section">${heading("Chart & Summary", "कुंडली व सारांश")}</h2>
  <div class="row">
    <div class="chart-col">
      <div class="chart-wrap">${svg}</div>
    </div>
    <div class="summary-col">
      <div class="pillars">
        <div class="pillar"><div class="label">${heading("Lagna", "लग्न")}</div><div class="val">${esc(rashiName(chart.lagnaRashi))}</div></div>
        <div class="pillar"><div class="label">${heading("Chandra", "चंद्र राशि")}</div><div class="val">${esc(rashiName(chart.moonRashi))}</div></div>
        <div class="pillar"><div class="label">${heading("Surya", "सूर्य राशि")}</div><div class="val">${esc(rashiName(chart.sunRashi))}</div></div>
      </div>
      <div class="meta-card">
        <h3>${heading("Janma Nakshatra", "जन्म नक्षत्र")}</h3>
        <div class="v">${esc(nakName(chart.moonNakshatra.index))} · ${heading("pada", "पद")} ${chart.moonNakshatra.pada}</div>
        <div class="x">${heading("Lord", "स्वामी")}: ${esc(hindi ? nak.lordHi : nak.lordEn)} · ${heading("Gana", "गण")}: ${esc(nak.ganaHi)}</div>
      </div>
      <div class="meta-card">
        <h3>${heading("Lagna degree", "लग्न अंश")}</h3>
        <div class="v">${chart.lagnaDegree.toFixed(2)}°</div>
        <div class="x">${heading("Lagna lord", "लग्नेश")}: ${esc(hindi ? lagna.lordHi : lagna.lordEn)}</div>
      </div>
    </div>
  </div>

  <div class="mahadasha">
    <div class="title">🕉️ ${heading("Current Mahadasha (Vimshottari)", "वर्तमान महादशा (विंशोत्तरी)")}</div>
    <div class="lord">${esc(planetName(chart.mahadasha.lord))}</div>
    <div class="when">
      ${heading("Starts", "प्रारंभ")}: ${chart.mahadasha.start.toISOString().slice(0, 10)} ·
      ${heading("Ends", "समाप्ति")}: ${chart.mahadasha.end.toISOString().slice(0, 10)} ·
      ${chart.mahadasha.totalYears} ${heading("years", "वर्ष")}
    </div>
  </div>

  <h2 class="section">${heading("Planetary Positions", "ग्रह स्थिति")}</h2>
  <table class="planets">
    <thead>
      <tr>
        <th>${heading("Planet", "ग्रह")}</th>
        <th>${heading("Rashi", "राशि")}</th>
        <th>${heading("Degree", "अंश")}</th>
        <th>${heading("House", "भाव")}</th>
        <th>${heading("Nakshatra · Pada", "नक्षत्र · पद")}</th>
      </tr>
    </thead>
    <tbody>
      ${planetRows}
    </tbody>
  </table>

  <div class="footer">
    ${heading(
      "Calculations: Lahiri ayanamsa · sidereal · astronomy-engine",
      "गणनाएं: लाहिड़ी अयनांश · निरयन · astronomy-engine"
    )}<br/>
    aapkajyotish.app &nbsp;·&nbsp; ${heading("Generated", "तैयार")}: ${esc(generated)}
  </div>
</body>
</html>`;
}

// ──────────────────────────────────────────────────────────────
// Public API
// ──────────────────────────────────────────────────────────────

export interface PdfResult {
  ok: boolean;
  uri?: string;
  shared?: boolean;
  error?: string;
}

/**
 * Render the kundli as a PDF, save it to a cache file, and offer to share it.
 * Never throws — always returns a PdfResult describing what happened.
 */
export async function generateKundliPdf(
  chart: BirthChart,
  person: PdfPerson,
  lang: "hi" | "en" = "hi"
): Promise<PdfResult> {
  try {
    const html = buildHtml(chart, person, lang === "hi");

    if (Platform.OS === "web") {
      // Open the HTML in a new tab and trigger the browser print dialog.
      // User can choose "Save as PDF" from there — same UX as native share.
      const win = typeof window !== "undefined"
        ? window.open("", "_blank")
        : null;
      if (!win) return { ok: false, error: "popup_blocked" };
      win.document.open();
      win.document.write(html);
      win.document.close();
      try {
        win.focus();
        win.print();
      } catch {
        // print() can throw if user navigates away; the tab still has the HTML.
      }
      return { ok: true, uri: "about:blank", shared: false };
    }

    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const Print = require("expo-print") as typeof import("expo-print");
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const Sharing = require("expo-sharing") as typeof import("expo-sharing");

    const { uri } = await Print.printToFileAsync({ html, base64: false });
    if (!uri) return { ok: false, error: "no_uri" };

    let shared = false;
    try {
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          dialogTitle: lang === "hi" ? "कुंडली शेयर करें" : "Share Kundli",
          mimeType: "application/pdf",
          UTI: "com.adobe.pdf",
        });
        shared = true;
      }
    } catch {
      // Share sheet dismissed — keep the file, user can still find it.
    }

    return { ok: true, uri, shared };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.warn("[kundliPdf]", msg);
    return { ok: false, error: msg };
  }
}
