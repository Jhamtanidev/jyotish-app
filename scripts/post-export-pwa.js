// Post-processes the `dist/` produced by `expo export --platform web`
// so the site is an installable PWA:
//   - writes dist/manifest.json
//   - copies 192 + 512 icons to dist/
//   - injects <link rel="manifest"> and Apple PWA meta into every dist/*.html

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

if (!fs.existsSync(DIST)) {
  console.error("[pwa] dist/ not found — run `expo export --platform web` first");
  process.exit(1);
}

const manifest = {
  name: "Aapka Jyotish",
  short_name: "Jyotish",
  start_url: "/",
  scope: "/",
  display: "standalone",
  background_color: "#FF6B00",
  theme_color: "#FF6B00",
  description:
    "Authentic Vedic kundli, horoscope, panchang & matching — Hindi, offline.",
  icons: [
    { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any maskable" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
  ],
};

fs.writeFileSync(
  path.join(DIST, "manifest.json"),
  JSON.stringify(manifest, null, 2)
);

const copyIfMissing = (from, to) => {
  if (fs.existsSync(from)) fs.copyFileSync(from, to);
};
copyIfMissing(path.join(ROOT, "assets/icon-192.png"), path.join(DIST, "icon-192.png"));
copyIfMissing(path.join(ROOT, "store-assets/play-icon-512.png"), path.join(DIST, "icon-512.png"));

const headInject = [
  '<link rel="manifest" href="/manifest.json">',
  '<meta name="theme-color" content="#FF6B00">',
  '<meta name="apple-mobile-web-app-capable" content="yes">',
  '<meta name="apple-mobile-web-app-status-bar-style" content="default">',
  '<meta name="apple-mobile-web-app-title" content="Jyotish">',
  '<link rel="apple-touch-icon" href="/icon-192.png">',
].join("");

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".html")) {
      let html = fs.readFileSync(full, "utf8");
      if (!html.includes('rel="manifest"')) {
        html = html.replace("</head>", `${headInject}</head>`);
        fs.writeFileSync(full, html);
      }
    }
  }
}
walk(DIST);

console.log("[pwa] manifest + icons + meta injected into", DIST);
