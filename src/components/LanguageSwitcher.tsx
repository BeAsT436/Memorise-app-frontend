import { SUPPORTED_LANGS } from "@/locales/resources";
import { Button } from "./ui/button";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router";

export const LanguageSwitcher = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const navigateTo = (code: string) => {
    const [, , ...rest] = pathname.split("/");
    const tail = rest.length ? `/${rest.join("/")}` : "";

    navigate(`/${code}${tail}`);
  };
  return (
    <>
      <div aria-label={t("language.label")} role="group" className="flex gap-2">
        {SUPPORTED_LANGS.map((lang) => (
          <Button
            variant={i18n.resolvedLanguage == lang ? "default" : "outline"}
            onClick={() => navigateTo(lang)}
            key={lang}
          >
            {lang}
          </Button>
        ))}
      </div>
    </>
  );
};
