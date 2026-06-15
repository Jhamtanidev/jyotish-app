import { useTranslation } from "react-i18next";
import { useLanguageStore } from "../store/languageStore";
import { LANGUAGES, LanguageCode } from "../constants/languages";

export const useLanguage = () => {
  const { t } = useTranslation();
  const { currentLanguage, setLanguage, loadLanguage } = useLanguageStore();
  const currentLangMeta = LANGUAGES.find((l) => l.code === currentLanguage);

  return {
    t,
    currentLanguage,
    setLanguage,
    loadLanguage,
    currentLangMeta,
    languages: LANGUAGES,
    isHindi: currentLanguage === "hi",
    isEnglish: currentLanguage === "en",
  };
};
