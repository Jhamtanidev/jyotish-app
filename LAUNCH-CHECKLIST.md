# 🚀 Aapka Jyotish — Play Store Launch Checklist

Everything that has to happen between **today** and the green "your app is live" banner. Tick items off in this order.

---

## 0. Prerequisite — EAS login (one-time, ~2 min)

```powershell
npx eas-cli login
```

A browser opens. Sign in with the free Expo account at https://expo.dev. After this, `npx eas-cli whoami` will print your username.

Then trigger the builds:

```powershell
# Production AAB — what you upload to Play Console
npx eas-cli build --platform android --profile production --non-interactive

# Preview APK — for direct phone install (production-like, MMKV enabled)
npx eas-cli build --platform android --profile preview --non-interactive
```

For each build EAS will ask once whether to generate a new Android upload keystore — answer **yes** and let EAS manage it. **Back it up later** with:

```powershell
npx eas-cli credentials
```

Build URLs print to your terminal and to https://expo.dev/accounts/<you>/projects/jyotish-app/builds. The `.aab` and `.apk` become downloadable when the build finishes (~10–20 min).

---

## 1. Play Console account (~30 min, $25 one-time)

1. Go to https://play.google.com/console/signup
2. Pay the **$25 one-time** developer registration fee.
3. Choose **Personal** account type (faster verification) **or** **Organization** if you have a business entity ready.
4. ⚠️ **The 12-tester rule:**
   - Personal accounts opened on or after **Nov 13, 2023** must run a *closed test* with at least **12 testers for 14 continuous days** before production access is granted.
   - Organization accounts are exempt.
   - Plan for the closed-test window early — start collecting tester emails today.

---

## 2. Create the app in Play Console

App details → **Create app**:

| Field | Value |
|---|---|
| App name | **Aapka Jyotish** |
| Default language | **Hindi (India)** — हिन्दी |
| App or game | App |
| Free or paid | **Free** |
| Declarations | All boxes that apply (Play policies + US export laws) |

---

## 3. Upload the AAB

1. **Release → Testing → Closed testing → Create new release**
2. Upload the `.aab` downloaded from EAS.
3. Release name auto-fills (e.g. `1 (1.0.0)`).
4. Release notes — paste:

```
पहला संस्करण — कुंडली, राशिफल, पंचांग और कुंडली मिलान।
First release — birth chart, horoscope, panchang and kundli matching.
```

---

## 4. Store listing copy (paste-ready)

### Short description (Hindi — 80 char max)

```
प्रामाणिक वैदिक कुंडली, राशिफल, पंचांग और मिलान — हिंदी में, बिना इंटरनेट।
```
*(78 characters)*

### Short description (English — 80 char max)

```
Authentic Vedic kundli, horoscope, panchang & matching — Hindi, offline.
```
*(72 characters)*

### Full description (Hindi — 4000 char max)

```
🕉️ आपका ज्योतिष — आपकी जेब में एक प्रामाणिक वैदिक ज्योतिष गुरु

जन्म कुंडली से लेकर रोज़ के राशिफल तक, पंचांग से कुंडली मिलान तक — सब कुछ हिंदी और 9 अन्य भारतीय भाषाओं में, और सबसे ख़ास बात: आपका जन्म विवरण कभी भी आपके फ़ोन से बाहर नहीं जाता।

✨ क्या क्या मिलेगा

🔯 सटीक जन्म कुंडली
सही खगोलीय गणनाओं (Lahiri अयनांश, निरयन) पर आधारित जन्मकुंडली। उत्तर भारतीय कुंडली चक्र, सभी ९ ग्रहों की स्थिति, लग्न, चंद्र राशि, सूर्य राशि, जन्म नक्षत्र और वर्तमान विंशोत्तरी महादशा — एक नज़र में।

📿 रोज़ का राशिफल
१२ राशियों के लिए दैनिक, साप्ताहिक और मासिक राशिफल। प्रेम, करियर, स्वास्थ्य, धन — हर पहलू का अलग-अलग विवरण। शुभ अंक, शुभ रंग और दैनिक उपाय भी।

📅 पंचांग व मुहूर्त
तिथि, नक्षत्र, योग, करण, वार — हर रोज़ सूर्योदय से। राहुकाल, यमगण्ड, गुलिक काल और अभिजित व ब्रह्म मुहूर्त। आपके शहर के सूर्योदय-सूर्यास्त के अनुसार।

💑 अष्टकूट कुंडली मिलान
पूरा वैदिक गुण मिलान — वर्ण, वश्य, तारा, योनि, ग्रह मैत्री, गण, भकूट और नाड़ी। ३६ में से कितने गुण मिले? मंगल दोष की जाँच साथ में।

🌌 २७ नक्षत्र, १२ राशि — गहरी जानकारी
हर राशि और हर नक्षत्र का स्वामी, देवता, गण, स्वभाव, करियर मार्ग, प्रेम जीवन, स्वास्थ्य, बीज मंत्र — सब विस्तार से।

📄 PDF कुंडली डाउनलोड
अपनी कुंडली को सुंदर PDF रूप में सहेजें और परिवार के साथ शेयर करें।

🌐 १० भारतीय भाषाएं
हिंदी, English, தமிழ், తెలుగు, मराठी, বাংলা, ગુજરાતી, ಕನ್ನಡ, ଓଡ଼ିଆ, മലയാളം।

🔒 आपकी गोपनीयता हमारी प्रथमिकता
• कोई अकाउंट नहीं, कोई लॉगिन नहीं
• कोई एनालिटिक्स, कोई ट्रैकिंग, कोई विज्ञापन नहीं
• आपका जन्म विवरण केवल आपके फ़ोन पर रहता है — सर्वर पर कभी नहीं भेजा जाता
• केवल एक नेटवर्क कॉल: शहर का नाम geocoding सेवा को (वो भी अनाम)

🆓 १००% निःशुल्क
कोई पेड फ़ीचर नहीं, कोई विज्ञापन नहीं। सब कुछ खुला, सब कुछ निःशुल्क।

📐 गणनाओं का आधार
सभी ग्रह स्थितियाँ astronomy-engine पुस्तकालय द्वारा वास्तविक खगोलीय गणनाओं से प्राप्त होती हैं, जिनमें लाहिड़ी अयनांश घटाकर निरयन (सिडरियल) मान निकाला जाता है — यही पारंपरिक भारतीय ज्योतिष की मानक पद्धति है।

📲 ज्योतिष की हर ज़रूरत के लिए एक ही ऐप — सरल, सुंदर, और पूरी तरह ऑफ़लाइन।

जन्म कुंडली, राशिफल, पंचांग, कुंडली मिलान, वैदिक ज्योतिष, जन्म पत्रिका, मंगल दोष, गुण मिलान, राशि, नक्षत्र, मुहूर्त, राहुकाल, भारतीय ज्योतिष, हिंदी ज्योतिष
```

### Full description (English — 4000 char max)

```
🕉️ Aapka Jyotish — Authentic Vedic Astrology in Your Pocket

From your birth chart to today's horoscope, from panchang to kundli matching — everything in Hindi and 9 other Indian languages, and the part we're proudest of: your birth details never leave your phone.

✨ What you get

🔯 Accurate Birth Chart (Janma Kundli)
Real astronomical calculations using the Lahiri ayanamsa (sidereal). North Indian chart, all 9 grahas positioned per house, Lagna, Chandra Rashi, Surya Rashi, Janma Nakshatra with pada, and your current Vimshottari Mahadasha — all at a glance.

📿 Daily Rashifal (Horoscope)
Daily, weekly, and monthly horoscope for all 12 rashis. Love, career, health, finance — every dimension separately. Lucky number, lucky colour, and a daily remedy.

📅 Panchang & Muhurta
Tithi, nakshatra, yoga, karana, vara — computed at sunrise the traditional way. Rahu Kaal, Yamaganda, Gulika; Abhijit and Brahma muhurta. Driven by your city's actual sunrise/sunset.

💑 Ashtakoot Kundli Matching
Full Vedic Guna Milan — Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, Nadi. Out of 36, how many gunas match? Manglik dosha check included.

🌌 27 Nakshatras, 12 Rashis — deep dives
For every rashi and every nakshatra: lord, deity, gana, nature, career path, love life, health notes, beej mantra — all in detail.

📄 PDF Kundli Download
Save your chart as a beautiful PDF and share it with family.

🌐 10 Indian Languages
Hindi, English, Tamil, Telugu, Marathi, Bangla, Gujarati, Kannada, Odia, Malayalam.

🔒 Privacy-first by design
• No account, no login
• No analytics, no tracking, no ads
• Your birth details live only on your phone — never on a server
• Exactly one network call: an anonymous city-name lookup to a public geocoding service

🆓 100% Free
No paid features, no ads. Everything open, everything free.

📐 How calculations are produced
All planetary positions come from real astronomical calculations via the astronomy-engine library, with the Lahiri ayanamsa subtracted to convert from tropical to sidereal — the standard method of traditional Indian astrology.

📲 One app for every astrology need — simple, beautiful, and fully offline.

birth chart, kundli, rashifal, horoscope, panchang, kundli matching, vedic astrology, janam patri, manglik dosha, guna milan, rashi, nakshatra, muhurta, rahu kaal, indian astrology, hindi astrology, lahiri ayanamsa
```

---

## 5. Graphics upload

| Asset | File | Where in Play Console |
|---|---|---|
| App icon (high-res) | `store-assets/play-icon-512.png` (512×512) | Store listing → Graphics → App icon |
| Feature graphic | `store-assets/feature-graphic.png` (1024×500) | Store listing → Graphics → Feature graphic |
| Phone screenshots (min 2, max 8) | composite of `store-assets/screenshot-frames/0X-*.png` (1080×1920) with your real app screenshots dropped into the white inner area | Store listing → Graphics → Phone screenshots |

**Tip for screenshots:** open each frame in any image editor (or even PowerPoint), paste your real app screenshot into the cream-coloured inner rectangle, export as PNG. The templates are already 9:16, which is what Play Store expects.

---

## 6. Host the privacy policy (required, 5 min)

Play Store needs a **public URL** that returns the privacy policy. Cheapest option:

### Option A — GitHub Pages (free, custom domain optional)

```powershell
# Create a new public repo
gh repo create aapkajyotish/privacy --public --add-readme

# Copy our file into it as index.html
copy privacy-policy.html ..\aapkajyotish-privacy\index.html
cd ..\aapkajyotish-privacy
git add index.html
git commit -m "publish privacy policy"
git push

# In repo Settings → Pages → main branch → / (root) → Save
```

Public URL → `https://aapkajyotish.github.io/privacy/`

### Option B — Cloudflare Pages (Netlify Drop also works)

Drag-and-drop `privacy-policy.html` to https://pages.cloudflare.com → instant URL.

Paste the resulting URL into Play Console → App content → Privacy policy.

---

## 7. Data safety form (Play Console → App content → Data safety)

| Question | Answer |
|---|---|
| Does your app collect or share any of the required user data types? | **No** |
| Is all of the user data collected by your app encrypted in transit? | **N/A** (no data collected) |
| Do you provide a way for users to request that their data is deleted? | **Yes** (uninstall removes all local data; in-app trash icon removes individual kundlis) |

If Play prompts you to declare the geocoding API call:
- Type: **App functionality** (location lookup)
- Optional: Yes
- Collected: No (we send only the typed city string, no identifier)
- Shared: No
- Processed ephemerally only: **Yes**

---

## 8. Content rating questionnaire

For an astrology app, all answers are **No** → expected rating **Everyone**. Walk through each section; takes ~5 min.

---

## 9. Target audience & content

- **Target age:** 18+ (safest for an astrology app — avoids the COPPA-style restrictions even though we collect no data)
- **App access:** All functionality available without restrictions
- **Ads:** No
- **News app:** No
- **COVID-19 contact tracing:** No
- **Government app:** No
- **Financial features:** No

---

## 10. Closed test setup (the 14-day wait)

1. **Internal testing track** first (instant) — add yourself + 1–2 friends as testers, install via the Play opt-in link, verify the app installs and runs end-to-end.
2. **Closed testing track** — add **at least 12 tester emails** (use friends, family, the WhatsApp astrology group, etc.).
3. Each tester must:
   - Open the opt-in link
   - Install the app from Play Store (NOT side-load)
   - Use the app at least once
4. Wait **14 continuous days** with ≥ 12 active testers.

---

## 11. Production release

After day 14:
- Play Console → Production → **Create new release**
- Pick "Use existing release from closed testing"
- Submit for review (usually 1–7 days first time)

---

## Pre-launch checklist (technical, all already PASS as of this writing)

| Check | Status |
|---|---|
| `npx tsc --noEmit` | ✅ 0 errors |
| `npm test` | ✅ 103/103 |
| `npx expo-doctor` | ✅ 18/18 |
| `app.json` has versionCode, package, permissions minimal | ✅ |
| Hermes engine enabled | ✅ (jsEngine: "hermes" + SDK 54 default) |
| Minification: Hermes bytecode shipped; R8 minifies the small native shim layer on release | ✅ Expo default |
| Privacy policy file exists | ✅ `privacy-policy.html` |
| `icon.png` 1024×1024 | ✅ |
| `adaptive-icon.png` 1024×1024 + `backgroundColor` "#FF6B00" | ✅ |
| Store icon 512×512 | ✅ `store-assets/play-icon-512.png` |
| Feature graphic 1024×500 | ✅ `store-assets/feature-graphic.png` |
| 6 phone-screenshot frames 1080×1920 | ✅ `store-assets/screenshot-frames/` |

---

## A note on the EAS-managed keystore

When `eas build` asks "Generate a new Android Keystore?", choose **yes**. Once your first build finishes, immediately run:

```powershell
npx eas-cli credentials -p android
```

…and **export and securely back up the keystore** (download the `.jks`, store the keystore + key password somewhere safe — a password manager works). If you lose it you can never push an update to the same Play listing — you'd have to publish a brand-new app.
