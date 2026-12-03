import { useEffect, useMemo, useState } from "react";
import english from "../locales/en.json";
import swedish from "../locales/sv.json";
import { LanguageContext } from "./LanguageContext.jsx";

const translations = { en: english, sv: swedish };

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      content: translations[language],
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
