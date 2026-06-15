# Security & Privacy Notes — Aapka Jyotish

This is an offline-first astrology app. No accounts, no backend, no analytics.
This document captures the security posture so it stays honest as the codebase
grows.

## Data we collect

- Birth name, date, time, place — stored **only** in AsyncStorage on the device.
- Optional device location — used to compute panchang/lagna **only at request time**.
- No analytics, no telemetry, no crash reporting, no advertising IDs.

## Outbound network calls

Exactly one endpoint, all HTTPS, no API key:

| Purpose       | URL                                            | Method | Data sent                  |
| ------------- | ---------------------------------------------- | ------ | -------------------------- |
| Place lookup  | `https://geocoding-api.open-meteo.com/v1/search` | GET    | the typed search string    |

The request is bounded by an 8-second `AbortController` timeout and the
response is shape-checked before use (`src/utils/geocoding.ts`).

## Permissions

| Platform | Permission                | Why                                            |
| -------- | ------------------------- | ---------------------------------------------- |
| Android  | `ACCESS_COARSE_LOCATION`  | sunrise/sunset & lagna for the user's city     |
| iOS      | `NSLocationWhenInUseUsageDescription` | same — foreground-only                      |

No `ACCESS_FINE_LOCATION`, no background location, no contacts, no camera, no
photos, no notifications, no microphone.

## Code-execution surface

- No `eval()`, no `new Function()`, no `dangerouslySetInnerHTML`.
- User input feeds into one place: the geocoding URL — and that is wrapped
  with `encodeURIComponent`.
- All other inputs (name, dob, tob, place) flow through validators in
  `src/utils/validation.ts` before reaching any compute path.

## Storage

- All user data lives in AsyncStorage (plain JSON, on-device, not backed up
  by Expo Go).
- Stores wrap `JSON.parse` with `safeJsonParse` — a corrupted blob resets the
  key instead of crashing the app.
- **Future:** when a sync/login feature is added, birth data should move to
  `expo-secure-store` (encrypted at rest) and travel only over TLS. Do not
  add login before this is in place.

## Production build hardening (apply in EAS build prompt)

The dev build is intentionally permissive. Before shipping a release APK:

1. **Hermes** — already default in Expo SDK 54. The shipped bundle is
   Hermes bytecode, not readable JS source.
2. **ProGuard / R8** — add to `app.json`:
   ```json
   "android": {
     "enableProguardInReleaseBuilds": true,
     "enableShrinkResourcesInReleaseBuilds": true
   }
   ```
   Do **not** add this in dev — it breaks fast refresh.
3. **TLS pinning** — not required for our public Open-Meteo endpoint, but
   reconsider if any private endpoints are added later.
4. **Build provenance** — sign with EAS-managed keys; never commit a
   keystore.

## What we don't claim

- We do not claim the app is "unhackable." Anything that runs on a user's
  device can be inspected.
- We do not claim military-grade encryption — there is none, because there
  is no remote data to encrypt.
- We do claim: **nothing leaves the device except the typed place query.**
  That is verifiable by reading `src/utils/geocoding.ts` — the only `fetch()`
  call site in the codebase.

## Audit checklist (re-run before each release)

```bash
# 1. No accidental secrets
rg -i "API_KEY|SECRET|PASSWORD|BEARER|ACCESS_TOKEN|PRIVATE_KEY" src/

# 2. No code-injection sinks
rg "eval\(|new Function\(|dangerouslySetInnerHTML" src/

# 3. HTTPS only — no plain http
rg "http://" src/

# 4. Exactly one fetch() call site
rg "fetch\(|axios|XMLHttpRequest" src/

# 5. Tests pass
npm test
```
