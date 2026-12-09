import { enUS, Locale, uk } from "date-fns/locale";

const locales: Record<string, Locale> = { en: enUS, uk: uk };
export const getLocale = (language?: string): Locale => locales[language ?? "en"];