import { createContext, useContext, useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

export type Language = "ar" | "en";

const LanguageContext = createContext<Language | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  const language = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ar";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  return <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const language = useContext(LanguageContext);

  if (!language) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return { language, isArabic: language === "ar" };
};
