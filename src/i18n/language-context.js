import { createContext, useContext } from "react";

export const LanguageContext = createContext(null);

// Renvoie { lang, setLang, t } : `lang` vaut "fr" ou "en", `t` contient les textes de l'interface
// dans la langue active (voir translations.js).
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage doit être utilisé à l'intérieur de <LanguageProvider>.");
  return context;
}
