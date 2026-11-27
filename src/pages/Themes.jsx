import { ArrowLeft, Palette } from "lucide-react";
import { Link } from "react-router-dom";
import { PreferenceControls } from "@/components/PreferenceControls";
import { useLanguage } from "@/i18n/language-context";

export const Themes = () => {
  const { t } = useLanguage();

  return (
    <main className="grid min-h-svh place-items-center bg-background px-6 py-16 text-center text-foreground">
      <PreferenceControls className="fixed top-4 right-4 z-50" />
      <div className="max-w-xl">
        <Palette aria-hidden="true" className="mx-auto size-12 rounded-xl bg-primary/10 p-3 text-primary" />
        <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">{t.themes.title}</h1>
        <p className="mt-4 leading-relaxed text-foreground/75">{t.themes.text}</p>
        <Link to="/" className="cosmic-button mt-8 inline-flex min-h-11 items-center gap-2">
          <ArrowLeft size={18} aria-hidden="true" />
          {t.themes.back}
        </Link>
      </div>
    </main>
  );
};
