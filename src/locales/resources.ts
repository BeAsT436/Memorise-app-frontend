import enJson from "./en.json";
import ukJson from "./uk.json";

export const SUPPORTED_LANGS = ["en", "uk"];
export const resources = {
  en: { translation: enJson },
  uk: { translation: ukJson },
};
export const isSupportedLanguage = (lang: unknown) =>
  typeof lang === "string" && SUPPORTED_LANGS.includes(lang);
