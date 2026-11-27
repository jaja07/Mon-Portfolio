import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useColorMode } from "@/hooks/use-document-theme";
import { useLanguage } from "@/i18n/language-context";

// Bouton clair / sombre. Le thème enregistré est appliqué au démarrage dans main.jsx.
export const ThemeToggle = ({ className }) => {
  const isDarkMode = useColorMode() === "dark";
  const { t } = useLanguage();
  const label = isDarkMode ? t.preferences.toLight : t.preferences.toDark;

  const toggleTheme = () => {
    const nextTheme = isDarkMode ? "light" : "dark";
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      // Stockage indisponible : le thème vaut pour cette visite seulement.
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        "grid size-9 place-items-center rounded-full text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none",
        className,
      )}
    >
      {isDarkMode ? <Sun aria-hidden="true" className="size-5 text-yellow-300" /> : <Moon aria-hidden="true" className="size-5" />}
    </button>
  );
};
