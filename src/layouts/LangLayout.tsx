import { Navigate, Outlet, useLocation, useParams } from "react-router";
import { isSupportedLanguage } from "@/locales/resources";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
export const LangLayout = () => {
  const { lang } = useParams();
  const supported = isSupportedLanguage(lang);
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  useEffect(() => {
    if (supported&&i18n.resolvedLanguage !== lang) {
      i18n.changeLanguage(lang);
    }
  }, [lang,supported,i18n]);

  if (!supported) {
    const fallback = i18n.resolvedLanguage ?? "en";
    return <Navigate replace to={`/${fallback}${pathname}`} />;
  }
  return <Outlet />;
};
