import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/language-context";

export const NotFound = () => {
  const { t } = useLanguage();

  return (
    <main className="grid min-h-svh place-items-center bg-background px-6 text-center text-foreground">
      <div>
        <p className="font-mono text-sm text-foreground/60">404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">{t.notFound.title}</h1>
        <Link to="/" className="cosmic-button mt-8 inline-flex min-h-11 items-center gap-2">
          <ArrowLeft size={18} aria-hidden="true" />
          {t.notFound.back}
        </Link>
      </div>
    </main>
  );
};
