import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ar from "./locales/ar/translation.json";
import en from "./locales/en/translation.json";
import fr from "./locales/fr/translation.json";

const supportedLanguages = ["fr", "en", "ar"];
const storedLanguage = localStorage.getItem("asugen-language");
const initialLanguage = supportedLanguages.includes(storedLanguage)
  ? storedLanguage
  : "fr";

i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: fr },
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: initialLanguage,
  fallbackLng: "fr",
  interpolation: { escapeValue: false },
});

document.documentElement.lang = initialLanguage;
document.documentElement.dir = initialLanguage === "ar" ? "rtl" : "ltr";

i18n.on("languageChanged", (language) => {
  localStorage.setItem("asugen-language", language);
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
});

export default i18n;
