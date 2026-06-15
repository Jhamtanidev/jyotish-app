import * as Location from "expo-location";

import { DEFAULT_CITY } from "../data/cities";

export interface ResolvedLocation {
  lat: number;
  lon: number;
  cityName: string;
  cityNameHi: string;
  isDeviceLocation: boolean;
}

export const FALLBACK_LOCATION: ResolvedLocation = {
  lat: DEFAULT_CITY.lat,
  lon: DEFAULT_CITY.lon,
  cityName: DEFAULT_CITY.name,
  cityNameHi: DEFAULT_CITY.nameHi,
  isDeviceLocation: false,
};

/**
 * Request location permission and return current position.
 * Falls back to Delhi gracefully on denial or error.
 */
export async function getCurrentLocation(): Promise<ResolvedLocation> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") return FALLBACK_LOCATION;

    const pos = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Lowest,
    });

    // Reverse-geocode for city name (best-effort, not fatal if it fails)
    let cityName = `${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°`;
    let cityNameHi = cityName;
    try {
      const places = await Location.reverseGeocodeAsync({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      });
      const place = places[0];
      if (place) {
        const name = place.city ?? place.subregion ?? place.region ?? "";
        if (name) {
          cityName = name;
          cityNameHi = name;
        }
      }
    } catch {
      // ignore reverse-geocode failures
    }

    return {
      lat: pos.coords.latitude,
      lon: pos.coords.longitude,
      cityName,
      cityNameHi,
      isDeviceLocation: true,
    };
  } catch {
    return FALLBACK_LOCATION;
  }
}
