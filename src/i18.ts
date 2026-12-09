import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { resources, SUPPORTED_LANGS } from "./locales/resources";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    resources: resources,
    fallbackLng: "en",
    supportedLngs: SUPPORTED_LANGS,
    defaultNS: "translation",
    detection: {
      order: ["localStorage", "navigator"],
      caches: ['localStorage'],
    },

    nonExplicitSupportedLngs: true,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n