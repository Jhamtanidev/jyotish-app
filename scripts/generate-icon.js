#!/usr/bin/env node
/**
 * Generate Aapka Jyotish app icons.
 * Produces:
 *   assets/icon-source.svg
 *   assets/adaptive-source.svg
 *   assets/icon.png            1024x1024
 *   assets/adaptive-icon.png   1024x1024 foreground on transparent
 *   assets/splash-icon.png     1024x1024 symbol only on transparent
 *   assets/favicon.png         48x48
 */

const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

const ASSETS = path.join(__dirname, "..", "assets");
if (!fs.existsSync(ASSETS)) fs.mkdirSync(ASSETS, { recursive: true });

const SIZE = 1024;
const C = SIZE / 2;

/** Build the inner symbol (sun + rays + zodiac ring + moon) as a string */
function innerSymbol({
  cx = C,
  cy = C,
  sunR = 200,
  rayInner = 240,
  rayOuter = 340,
  ringR = 440,
  moonAt = { x: cx + 270, y: cy - 270 },
  showMoon = true,
  showRing = true,
} = {}) {
  // 12 zodiac dots
  const dots = Array.from({ length: 12 }, (_, i) => {
    const a = ((i * 30 - 90) * Math.PI) / 180;
    const x = cx + ringR * Math.cos(a);
    const y = cy + ringR * Math.sin(a);
    return `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="11" />`;
  }).join("");

  // 12 sun rays — thin tapered triangles
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = i * 30;
    return `<g transform="translate(${cx},${cy}) rotate(${a})">
      <path d="M -14 -${rayInner} L 0 -${rayOuter} L 14 -${rayInner} Z" />
    </g>`;
  }).join("");

  // crescent moon (two overlapping discs)
  const moon = showMoon
    ? `<g>
        <circle cx="${moonAt.x}" cy="${moonAt.y}" r="80" fill="url(#moonGrad)" />
        <circle cx="${moonAt.x + 30}" cy="${moonAt.y - 12}" r="68" fill="${INNER_BG_REF}" />
      </g>`
    : "";

  return `
    ${showRing ? `<g fill="#FFE9B0" opacity="0.55">${dots}</g>` : ""}
    <g fill="#FFE9B0" opacity="0.85">${rays}</g>
    <circle cx="${cx}" cy="${cy}" r="${sunR}" fill="url(#sunGrad)" />
    <circle cx="${cx}" cy="${cy}" r="${sunR - 38}" fill="none" stroke="#8B2500" stroke-width="3" opacity="0.4" />
    <circle cx="${cx}" cy="${cy}" r="28" fill="#8B2500" />
    ${moon}
  `;
}

// "INNER_BG" is used to "cut" the crescent — we pass the background color
// of the variant being rendered (so the moon cutout looks like the same gradient).
let INNER_BG_REF = "url(#bg)";

function fullIconSvg() {
  INNER_BG_REF = "url(#bg)";
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}">
  <defs>
    <radialGradient id="bg" cx="40%" cy="35%" r="80%">
      <stop offset="0%"  stop-color="#FF9942" />
      <stop offset="55%" stop-color="#FF6B00" />
      <stop offset="100%" stop-color="#5C1900" />
    </radialGradient>
    <radialGradient id="sunGrad" cx="50%" cy="40%" r="60%">
      <stop offset="0%"  stop-color="#FFF3C0" />
      <stop offset="100%" stop-color="#FFB347" />
    </radialGradient>
    <radialGradient id="moonGrad" cx="30%" cy="30%" r="80%">
      <stop offset="0%"  stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#F8E6BC" />
    </radialGradient>
  </defs>
  <rect width="${SIZE}" height="${SIZE}" rx="220" fill="url(#bg)" />
  ${innerSymbol()}
</svg>`;
}

function adaptiveSvg() {
  // No background; sized to fit Android adaptive safe-zone (~66% center).
  INNER_BG_REF = "transparent";
  const scale = 0.66;
  const inner = innerSymbol({
    cx: C,
    cy: C,
    sunR: 200 * scale,
    rayInner: 240 * scale,
    rayOuter: 340 * scale,
    ringR: 440 * scale,
    moonAt: { x: C + 270 * scale, y: C - 270 * scale },
    showMoon: true,
    showRing: false, // adaptive area is masked to a circle, ring would be clipped
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}">
  <defs>
    <radialGradient id="sunGrad" cx="50%" cy="40%" r="60%">
      <stop offset="0%"  stop-color="#FFF3C0" />
      <stop offset="100%" stop-color="#FFB347" />
    </radialGradient>
    <radialGradient id="moonGrad" cx="30%" cy="30%" r="80%">
      <stop offset="0%"  stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#F8E6BC" />
    </radialGradient>
  </defs>
  ${inner}
</svg>`;
}

function splashSvg() {
  // Just the sun + rays + moon (no zodiac ring, no background), scaled down.
  INNER_BG_REF = "transparent";
  const scale = 0.45;
  const inner = innerSymbol({
    cx: C,
    cy: C,
    sunR: 200 * scale,
    rayInner: 240 * scale,
    rayOuter: 340 * scale,
    ringR: 440 * scale,
    moonAt: { x: C + 270 * scale, y: C - 270 * scale },
    showMoon: false,
    showRing: false,
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}">
  <defs>
    <radialGradient id="sunGrad" cx="50%" cy="40%" r="60%">
      <stop offset="0%"  stop-color="#FFE9B0" />
      <stop offset="100%" stop-color="#FF6B00" />
    </radialGradient>
  </defs>
  ${inner}
</svg>`;
}

async function main() {
  const fullSvg = fullIconSvg();
  fs.writeFileSync(path.join(ASSETS, "icon-source.svg"), fullSvg);

  const adaSvg = adaptiveSvg();
  fs.writeFileSync(path.join(ASSETS, "adaptive-source.svg"), adaSvg);

  const splSvg = splashSvg();
  fs.writeFileSync(path.join(ASSETS, "splash-source.svg"), splSvg);

  console.log("Rasterizing icon.png …");
  await sharp(Buffer.from(fullSvg))
    .resize(1024, 1024)
    .png()
    .toFile(path.join(ASSETS, "icon.png"));

  console.log("Rasterizing adaptive-icon.png …");
  await sharp(Buffer.from(adaSvg))
    .resize(1024, 1024)
    .png()
    .toFile(path.join(ASSETS, "adaptive-icon.png"));

  console.log("Rasterizing splash-icon.png …");
  await sharp(Buffer.from(splSvg))
    .resize(1024, 1024)
    .png()
    .toFile(path.join(ASSETS, "splash-icon.png"));

  console.log("Rasterizing favicon.png …");
  await sharp(Buffer.from(fullSvg))
    .resize(48, 48)
    .png()
    .toFile(path.join(ASSETS, "favicon.png"));

  console.log("✓ Done. Files in assets/:");
  for (const f of ["icon.png", "adaptive-icon.png", "splash-icon.png", "favicon.png"]) {
    const s = fs.statSync(path.join(ASSETS, f));
    console.log(`  ${f.padEnd(20)} ${(s.size / 1024).toFixed(1)} KB`);
  }
}

main().catch((e) => {
  console.error("Icon generation failed:", e);
  process.exit(1);
});
