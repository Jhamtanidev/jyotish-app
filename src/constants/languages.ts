export const LANGUAGES = [
  { code: "hi", label: "हिंदी", englishLabel: "Hindi", flag: "🇮🇳", rtl: false },
  { code: "en", label: "English", englishLabel: "English", flag: "🇬🇧", rtl: false },
  { code: "ta", label: "தமிழ்", englishLabel: "Tamil", flag: "🇮🇳", rtl: false },
  { code: "te", label: "తెలుగు", englishLabel: "Telugu", flag: "🇮🇳", rtl: false },
  { code: "mr", label: "मराठी", englishLabel: "Marathi", flag: "🇮🇳", rtl: false },
  { code: "bn", label: "বাংলা", englishLabel: "Bengali", flag: "🇮🇳", rtl: false },
  { code: "gu", label: "ગુજરાતી", englishLabel: "Gujarati", flag: "🇮🇳", rtl: false },
  { code: "kn", label: "ಕನ್ನಡ", englishLabel: "Kannada", flag: "🇮🇳", rtl: false },
  { code: "or", label: "ଓଡ଼ିଆ", englishLabel: "Odia", flag: "🇮🇳", rtl: false },
  { code: "ml", label: "മലയാളം", englishLabel: "Malayalam", flag: "🇮🇳", rtl: false },
] as const;

export type LanguageCode = typeof LANGUAGES[number]["code"];
export const DEFAULT_LANGUAGE: LanguageCode = "hi";
