import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/i18n/language-context";

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="py-12 px-4 bg-card relative border-t border-border mt-12 pt-8 flex flex-wrap justify-between items-center">
      <p className="text-sm text-foreground/70">
        &copy; {new Date().getFullYear()} Jarfino.co. {t.footer.rights}
      </p>
      <a
        href="#hero"
        aria-label={t.footer.backToTop}
        className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
      >
        <ArrowUp size={20} aria-hidden="true" />
      </a>
    </footer>
  );
};
