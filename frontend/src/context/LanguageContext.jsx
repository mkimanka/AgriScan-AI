import React, { createContext, useContext, useEffect, useState } from "react";
import { APP_CONFIG } from "../config/env";
import { TRANSLATIONS } from "../i18n/translations";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(APP_CONFIG.storageKeys.lang);
      return saved === "si" ? "si" : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(APP_CONFIG.storageKeys.lang, lang);
    } catch {
      // Ignore storage failures
    }
  }, [lang]);

  const setLang = (nextLang) => {
    setLangState(nextLang === "si" ? "si" : "en");
  };

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
