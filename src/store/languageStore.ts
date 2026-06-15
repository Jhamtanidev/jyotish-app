import { create } from "zustand";
import { storage } from "./storageStore";
import { LanguageCode, DEFAULT_LANGUAGE } from "../constants/languages";
import i18n from "../i18n";

interface LanguageStore {
  currentLanguage: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  loadLanguage: () => Promise<void>;
}

export const useLanguageStore = create<LanguageStore>((set) => ({
  currentLanguage: DEFAULT_LANGUAGE,
  setLanguage: (lang) => {
    storage.set("app_language", lang);
    i18n.changeLanguage(lang);
    set({ currentLanguage: lang });
  },
  loadLanguage: async () => {
    const saved = await storage.getStringAsync("app_language") as LanguageCode | undefined;
    const lang = saved ?? DEFAULT_LANGUAGE;
    i18n.changeLanguage(lang);
    set({ currentLanguage: lang });
  },
}));
