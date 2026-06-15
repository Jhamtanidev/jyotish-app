#!/usr/bin/env node
/**
 * scripts/generate-store-assets.js
 *
 * Produces all Play Store listing assets in /store-assets/.
 *
 *   play-icon-512.png            512x512  (high-res icon)
 *   feature-graphic.png         1024x500  (store banner)
 *   screenshot-frames/*.png     1080x1920 (6 marketing templates)
 *
 * Devanagari rendering depends on a Devanagari-capable system font being
 * available to librsvg / Pango. On Windows 10/11, "Nirmala UI" ships by
 * default and works. If your machine doesn't have one, fonts fall back to
 * a system default and Devanagari glyphs may show as tofu — re-run after
 * installing a Devanagari font.
 *
 * Source SVGs are written alongside each PNG so designs can be tweaked.
 */
const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

const OUT = path.join(__dirname, "..", "store-assets");
const FRAMES = path.join(OUT, "screenshot-frames");
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });
if (!fs.existsSync(FRAMES)) fs.mkdirSync(FRAMES, { recursive: true });

const DEVA_FAMILY =
  '"Nirmala UI", "Mangal", "Noto Sans Devanagari", "Sanskrit Text", serif';
const LATIN_FAMILY = '"Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif';

// ──────────────────────────────────────────────────────────────
// Shared SVG fragments
// ──────────────────────────────────────────────────────────────

function bgDefs(idSuffix = "") {
  return `
    <radialGradient id="bg${idSuffix}" cx="40%" cy="35%" r="80%">
      <stop offset="0%"  stop-color="#FF9942"/>
      <stop offset="55%" stop-color="#FF6B00"/>
      <stop offset="100%" stop-color="#5C1900"/>
    </radialGradient>
    <radialGradient id="sun${idSuffix}" cx="50%" cy="40%" r="60%">
      <stop offset="0%"  stop-color="#FFF3C0"/>
      <stop offset="100%" stop-color="#FFB347"/>
    </radialGradient>
    <radialGradient id="moon${idSuffix}" cx="30%" cy="30%" r="80%">
      <stop offset="0%"  stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#F8E6BC"/>
    </radialGradient>`;
}

function sunMoonSymbol({
  cx, cy, sunR = 200, rayInner = 240, rayOuter = 340, ringR = 440,
  moonAt = null, showMoon = true, showRing = true,
  bgRef = "url(#bg)", sufx = "",
} = {}) {
  const dots = showRing
    ? Array.from({ length: 12 }, (_, i) => {
        const a = ((i * 30 - 90) * Math.PI) / 180;
        const x = cx + ringR * Math.cos(a);
        const y = cy + ringR * Math.sin(a);
        return `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="11"/>`;
      }).join("")
    : "";
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = i * 30;
    return `<g transform="translate(${cx},${cy}) rotate(${a})">
      <path d="M -14 -${rayInner} L 0 -${rayOuter} L 14 -${rayInner} Z"/>
    </g>`;
  }).join("");
  const moonAtPos = moonAt ?? { x: cx + 270, y: cy - 270 };
  const moon = showMoon
    ? `<g>
        <circle cx="${moonAtPos.x}" cy="${moonAtPos.y}" r="80" fill="url(#moon${sufx})"/>
        <circle cx="${moonAtPos.x + 30}" cy="${moonAtPos.y - 12}" r="68" fill="${bgRef}"/>
      </g>`
    : "";
  return `
    ${showRing ? `<g fill="#FFE9B0" opacity="0.55">${dots}</g>` : ""}
    <g fill="#FFE9B0" opacity="0.85">${rays}</g>
    <circle cx="${cx}" cy="${cy}" r="${sunR}" fill="url(#sun${sufx})"/>
    <circle cx="${cx}" cy="${cy}" r="${sunR - 38}" fill="none" stroke="#8B2500" stroke-width="3" opacity="0.4"/>
    <circle cx="${cx}" cy="${cy}" r="28" fill="#8B2500"/>
    ${moon}`;
}

// ──────────────────────────────────────────────────────────────
// 1. Play Store icon (512x512)
// ──────────────────────────────────────────────────────────────

function iconSvg() {
  const S = 1024;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}">
  <defs>${bgDefs()}</defs>
  <rect width="${S}" height="${S}" fill="url(#bg)"/>
  ${sunMoonSymbol({ cx: S / 2, cy: S / 2 })}
</svg>`;
}

// ──────────────────────────────────────────────────────────────
// 2. Feature graphic (1024x500)
// ──────────────────────────────────────────────────────────────

function featureGraphicSvg() {
  const W = 1024, H = 500;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%"  stop-color="#FF9942"/>
      <stop offset="60%" stop-color="#FF6B00"/>
      <stop offset="100%" stop-color="#7A1F00"/>
    </linearGradient>
    <radialGradient id="sun" cx="50%" cy="40%" r="60%">
      <stop offset="0%"  stop-color="#FFF3C0"/>
      <stop offset="100%" stop-color="#FFB347"/>
    </radialGradient>
    <radialGradient id="moon" cx="30%" cy="30%" r="80%">
      <stop offset="0%"  stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#F8E6BC"/>
    </radialGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>

  <!-- soft sun-glow on the right -->
  <g transform="translate(820,250)" opacity="0.95">
    ${sunMoonSymbol({ cx: 0, cy: 0, sunR: 120, rayInner: 140, rayOuter: 200, ringR: 230, moonAt: { x: 140, y: -130 }, bgRef: "url(#bg)", sufx: "" })}
  </g>

  <!-- left text block -->
  <g transform="translate(60,160)">
    <text x="0" y="0"   fill="#FFFFFF" font-family='${DEVA_FAMILY}' font-size="76" font-weight="800">आपका ज्योतिष</text>
    <text x="0" y="68"  fill="#FFE9B0" font-family='${LATIN_FAMILY}' font-size="38" font-weight="600" opacity="0.95">Aapka Jyotish</text>
    <text x="0" y="160" fill="#FFFFFF" font-family='${DEVA_FAMILY}' font-size="30" font-weight="500" opacity="0.95">कुंडली &#8226; राशिफल &#8226; पंचांग &#8226; मिलान</text>
    <text x="0" y="210" fill="#FFE9B0" font-family='${LATIN_FAMILY}' font-size="22" opacity="0.85">Kundli &#8226; Rashifal &#8226; Panchang &#8226; Match</text>
  </g>
</svg>`;
}

// ──────────────────────────────────────────────────────────────
// 3. Screenshot templates (1080x1920) — 6 frames
// ──────────────────────────────────────────────────────────────

const SCREEN_FRAMES = [
  { id: "01-kundli",   hi: "सटीक जन्म कुंडली",     en: "Accurate Birth Chart",    accent: "#FF6B00" },
  { id: "02-rashifal", hi: "रोज़ का राशिफल",        en: "Daily Horoscope",         accent: "#D4537E" },
  { id: "03-match",    hi: "कुंडली मिलान",          en: "Kundli Matching",         accent: "#2471A3" },
  { id: "04-panchang", hi: "पंचांग व मुहूर्त",       en: "Panchang & Muhurta",      accent: "#2D7A3A" },
  { id: "05-langs",    hi: "10 भारतीय भाषाएं",      en: "10 Indian Languages",     accent: "#9C36B5" },
  { id: "06-free",     hi: "100% निःशुल्क",          en: "100% Free, No Ads",       accent: "#E67E22" },
];

function xmlEscape(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function screenshotFrameSvg({ hi, en, accent }) {
  const hiE = xmlEscape(hi);
  const enE = xmlEscape(en);
  const W = 1080, H = 1920;
  const innerX = 70, innerY = 360;
  const innerW = W - innerX * 2;
  const innerH = H - innerY - 220;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%"  stop-color="${accent}" stop-opacity="0.95"/>
      <stop offset="60%" stop-color="#FF6B00"/>
      <stop offset="100%" stop-color="#3A1100"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>

  <!-- Headline block -->
  <g transform="translate(${W / 2}, 180)">
    <text x="0" y="0"   text-anchor="middle" fill="#FFFFFF" font-family='${DEVA_FAMILY}' font-size="86" font-weight="800">${hiE}</text>
    <text x="0" y="78"  text-anchor="middle" fill="#FFE9B0" font-family='${LATIN_FAMILY}' font-size="42" font-weight="500" opacity="0.95">${enE}</text>
  </g>

  <!-- Inner placeholder for the real screenshot -->
  <rect
    x="${innerX}" y="${innerY}"
    width="${innerW}" height="${innerH}"
    rx="42"
    fill="#FFFDF9" stroke="#FFE9B0" stroke-width="6"
    fill-opacity="0.96" />
  <text x="${W / 2}" y="${innerY + innerH / 2}" text-anchor="middle"
        fill="#A0856A" font-family='${LATIN_FAMILY}' font-size="34" font-weight="500" opacity="0.5">
    [ drop your app screenshot here ]
  </text>

  <!-- Bottom branding strip -->
  <g transform="translate(${W / 2}, ${H - 110})">
    <text x="0" y="0" text-anchor="middle" fill="#FFFFFF" font-family='${DEVA_FAMILY}' font-size="36" font-weight="700">आपका ज्योतिष</text>
    <text x="0" y="44" text-anchor="middle" fill="#FFE9B0" font-family='${LATIN_FAMILY}' font-size="22" opacity="0.85">aapkajyotish.app</text>
  </g>
</svg>`;
}

// ──────────────────────────────────────────────────────────────
// Pipeline
// ──────────────────────────────────────────────────────────────

async function rasterize(svgString, outPath, width, height) {
  fs.writeFileSync(outPath.replace(/\.png$/, ".svg"), svgString);
  await sharp(Buffer.from(svgString)).resize(width, height).png().toFile(outPath);
  const stat = fs.statSync(outPath);
  console.log(`  ${path.relative(path.join(__dirname, ".."), outPath).padEnd(58)} ${width}x${height}  ${(stat.size / 1024).toFixed(1)} KB`);
}

async function main() {
  console.log("Generating Play Store assets …\n");

  console.log("Icon & banner:");
  await rasterize(iconSvg(), path.join(OUT, "play-icon-512.png"), 512, 512);
  await rasterize(featureGraphicSvg(), path.join(OUT, "feature-graphic.png"), 1024, 500);

  console.log("\nScreenshot frame templates:");
  for (const f of SCREEN_FRAMES) {
    await rasterize(
      screenshotFrameSvg(f),
      path.join(FRAMES, `${f.id}.png`),
      1080,
      1920
    );
  }

  console.log("\n✓ Done.");
}

main().catch((e) => {
  console.error("Asset generation failed:", e);
  process.exit(1);
});
