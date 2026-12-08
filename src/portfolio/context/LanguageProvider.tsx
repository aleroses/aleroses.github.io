import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import type { Language } from "../../translations/messages";
import { LanguageContext } from "./LanguageContext";

type LanguageProviderProps = {
  children: ReactNode;
};

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("language");

    if (saved === "en" || saved === "es") return saved;

    return "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
