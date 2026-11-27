import { cn } from "@/lib/utils";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";

// Langue + thème, côte à côte. Dans la navbar sur l'accueil, en haut à droite sur les autres pages.
export function PreferenceControls({ className }) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <LanguageSwitch />
      <ThemeToggle />
    </div>
  );
}
