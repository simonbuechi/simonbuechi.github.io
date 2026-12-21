import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import transDe from "./de.json";
import transEn from "./en.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    supportedLngs: ["en", "de"],
    fallbackLng: "en",
    cleanCode: true,
    lowerCaseLng: true,
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    keySeparator: ".",
    resources: {
      en: { translation: transEn },
      de: { translation: transDe },
    },
  });

export default i18n;
