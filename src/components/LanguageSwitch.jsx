import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/language-context";
import { languages } from "@/i18n/translations";

const languageNames = { fr: "Français", en: "English" };

// Sélecteur FR / EN : la langue active est surlignée.
export function LanguageSwitch({ className }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.preferences.language}
      className={cn("flex items-center rounded-full border border-foreground/15 p-0.5 text-xs font-semibold", className)}
    >
      {languages.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={languageNames[code]}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className="rounded-full px-2 py-1 text-foreground/70 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none aria-pressed:bg-primary aria-pressed:text-primary-foreground"
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
