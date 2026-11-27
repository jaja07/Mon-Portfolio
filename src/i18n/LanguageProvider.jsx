import { useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./language-context";
import { languages, translations } from "./translations";

const storageKey = "lang";

// Première visite : langue du navigateur (français → FR, toute autre langue → EN).
// Ensuite : le dernier choix fait avec le bouton FR / EN.
function getInitialLanguage() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (languages.includes(stored)) return stored;
  } catch {
    // Stockage indisponible (navigation privée) : on se rabat sur la langue du navigateur.
  }
  return navigator.language?.toLowerCase().startsWith("fr") ? "fr" : "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(storageKey, lang);
    } catch {
      // Le choix vaut alors pour cette visite seulement.
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: translations[lang] }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
