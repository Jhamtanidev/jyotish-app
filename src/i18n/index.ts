import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import hi from "./locales/hi.json";
import en from "./locales/en.json";
import ta from "./locales/ta.json";
import te from "./locales/te.json";
import mr from "./locales/mr.json";
import bn from "./locales/bn.json";
import gu from "./locales/gu.json";
import kn from "./locales/kn.json";
import or from "./locales/or.json";
import ml from "./locales/ml.json";

export const resources = { hi, en, ta, te, mr, bn, gu, kn, or, ml } as const;

i18n.use(initReactI18next).init({
  resources: Object.fromEntries(
    Object.entries(resources).map(([lang, ns]) => [lang, { translation: ns }])
  ),
  lng: "hi",
  fallbackLng: "hi",
  interpolation: { escapeValue: false },
  compatibilityJSON: "v4",
});

export default i18n;
