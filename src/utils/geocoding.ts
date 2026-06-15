/**
 * Geocoding via Open-Meteo (free, no API key).
 * Returns up to 8 matches with name + admin1 (state) + country + lat/lon.
 */

export interface GeoPlace {
  name: string;
  admin1?: string;
  country?: string;
  countryCode?: string;
  latitude: number;
  longitude: number;
  displayLabel: string;
}

// HTTPS-only — never downgrade.
const API = "https://geocoding-api.open-meteo.com/v1/search";
const NETWORK_TIMEOUT_MS = 8000;

interface RawHit {
  name?: unknown;
  admin1?: unknown;
  country?: unknown;
  country_code?: unknown;
  latitude?: unknown;
  longitude?: unknown;
}

function buildDisplay(name: string, admin1?: string, country?: string): string {
  return [name, admin1, country].filter(Boolean).join(", ");
}

/** Convert one raw hit into our typed shape, or null if the shape is wrong. */
function validateHit(h: unknown): GeoPlace | null {
  if (!h || typeof h !== "object") return null;
  const r = h as RawHit;
  if (typeof r.name !== "string" || r.name.trim() === "") return null;
  if (typeof r.latitude !== "number" || !Number.isFinite(r.latitude)) return null;
  if (typeof r.longitude !== "number" || !Number.isFinite(r.longitude)) return null;
  if (r.latitude < -90 || r.latitude > 90) return null;
  if (r.longitude < -180 || r.longitude > 180) return null;
  const admin1 = typeof r.admin1 === "string" ? r.admin1 : undefined;
  const country = typeof r.country === "string" ? r.country : undefined;
  const countryCode = typeof r.country_code === "string" ? r.country_code : undefined;
  return {
    name: r.name,
    admin1,
    country,
    countryCode,
    latitude: r.latitude,
    longitude: r.longitude,
    displayLabel: buildDisplay(r.name, admin1, country),
  };
}

export async function searchPlaces(
  query: string,
  signal?: AbortSignal
): Promise<GeoPlace[]> {
  const q = query.trim();
  if (q.length < 3) return [];

  // Compose an effective AbortSignal that fires on either the caller's signal
  // or our 8-second safety timeout — a hung server must never freeze the UI.
  const localCtrl = new AbortController();
  const timer = setTimeout(() => localCtrl.abort(), NETWORK_TIMEOUT_MS);
  const onUpstreamAbort = () => localCtrl.abort();
  if (signal) {
    if (signal.aborted) localCtrl.abort();
    else signal.addEventListener("abort", onUpstreamAbort);
  }

  try {
    const url = `${API}?name=${encodeURIComponent(q)}&count=8&language=en&format=json`;
    if (!url.startsWith("https://")) return [];
    const r = await fetch(url, { signal: localCtrl.signal });
    if (!r.ok) return [];
    const j = (await r.json()) as unknown;
    if (!j || typeof j !== "object") return [];
    const results = (j as { results?: unknown }).results;
    if (!Array.isArray(results)) return [];
    const out: GeoPlace[] = [];
    for (const h of results) {
      const v = validateHit(h);
      if (v) out.push(v);
    }
    return out;
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
    if (signal) signal.removeEventListener("abort", onUpstreamAbort);
  }
}

// ──────────────────────────────────────────────────────────────
// Offline fallback (when the API is unreachable)
// ──────────────────────────────────────────────────────────────

export const OFFLINE_FALLBACK_PLACES: GeoPlace[] = [
  { name: "Delhi",      admin1: "Delhi",        country: "India", latitude: 28.6139, longitude: 77.2090, displayLabel: "Delhi, Delhi, India" },
  { name: "Mumbai",     admin1: "Maharashtra",  country: "India", latitude: 19.0760, longitude: 72.8777, displayLabel: "Mumbai, Maharashtra, India" },
  { name: "Bengaluru",  admin1: "Karnataka",    country: "India", latitude: 12.9716, longitude: 77.5946, displayLabel: "Bengaluru, Karnataka, India" },
  { name: "Chennai",    admin1: "Tamil Nadu",   country: "India", latitude: 13.0827, longitude: 80.2707, displayLabel: "Chennai, Tamil Nadu, India" },
  { name: "Kolkata",    admin1: "West Bengal",  country: "India", latitude: 22.5726, longitude: 88.3639, displayLabel: "Kolkata, West Bengal, India" },
  { name: "Hyderabad",  admin1: "Telangana",    country: "India", latitude: 17.3850, longitude: 78.4867, displayLabel: "Hyderabad, Telangana, India" },
  { name: "Ahmedabad",  admin1: "Gujarat",      country: "India", latitude: 23.0225, longitude: 72.5714, displayLabel: "Ahmedabad, Gujarat, India" },
  { name: "Pune",       admin1: "Maharashtra",  country: "India", latitude: 18.5204, longitude: 73.8567, displayLabel: "Pune, Maharashtra, India" },
  { name: "Jaipur",     admin1: "Rajasthan",    country: "India", latitude: 26.9124, longitude: 75.7873, displayLabel: "Jaipur, Rajasthan, India" },
  { name: "Lucknow",    admin1: "Uttar Pradesh", country: "India", latitude: 26.8467, longitude: 80.9462, displayLabel: "Lucknow, Uttar Pradesh, India" },
  { name: "Surat",      admin1: "Gujarat",      country: "India", latitude: 21.1702, longitude: 72.8311, displayLabel: "Surat, Gujarat, India" },
  { name: "Vadodara",   admin1: "Gujarat",      country: "India", latitude: 22.3072, longitude: 73.1812, displayLabel: "Vadodara, Gujarat, India" },
  { name: "Bhopal",     admin1: "Madhya Pradesh", country: "India", latitude: 23.2599, longitude: 77.4126, displayLabel: "Bhopal, Madhya Pradesh, India" },
  { name: "Patna",      admin1: "Bihar",        country: "India", latitude: 25.5941, longitude: 85.1376, displayLabel: "Patna, Bihar, India" },
  { name: "Varanasi",   admin1: "Uttar Pradesh", country: "India", latitude: 25.3176, longitude: 82.9739, displayLabel: "Varanasi, Uttar Pradesh, India" },
  { name: "Indore",     admin1: "Madhya Pradesh", country: "India", latitude: 22.7196, longitude: 75.8577, displayLabel: "Indore, Madhya Pradesh, India" },
  { name: "Nagpur",     admin1: "Maharashtra",  country: "India", latitude: 21.1458, longitude: 79.0882, displayLabel: "Nagpur, Maharashtra, India" },
  { name: "Chandigarh", admin1: "Chandigarh",   country: "India", latitude: 30.7333, longitude: 76.7794, displayLabel: "Chandigarh, India" },
  { name: "Coimbatore", admin1: "Tamil Nadu",   country: "India", latitude: 11.0168, longitude: 76.9558, displayLabel: "Coimbatore, Tamil Nadu, India" },
  { name: "Kochi",      admin1: "Kerala",       country: "India", latitude: 9.9312,  longitude: 76.2673, displayLabel: "Kochi, Kerala, India" },
];

export function searchOfflineFallback(query: string): GeoPlace[] {
  const q = query.trim().toLowerCase();
  if (!q) return OFFLINE_FALLBACK_PLACES.slice(0, 8);
  return OFFLINE_FALLBACK_PLACES.filter((p) =>
    p.name.toLowerCase().includes(q)
  ).slice(0, 8);
}
