import { Download, Eye, Mail, Palette } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/language-context";
import { GithubIcon, LinkedinIcon, MediumIcon, XIcon } from "./icons/BrandIcons";
import { Reveal } from "./Reveal";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jarfino-houngbadji/", icon: LinkedinIcon },
  { label: "X", href: "https://x.com/edjr0sse", icon: XIcon },
  { label: "GitHub", href: "https://github.com/jaja07", icon: GithubIcon },
  { label: "Medium", href: "https://medium.com/@jarfinohoungbadji", icon: MediumIcon },
  { label: "E-mail", href: "mailto:jarfino.houngbadji@edu.ece.fr", icon: Mail },
];

export const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      aria-labelledby="profile-name"
      className="relative flex min-h-svh items-center justify-center px-6 pt-24 pb-12 sm:py-28"
    >
      <div id="about" className="relative w-full max-w-3xl scroll-mt-24 text-center">
        {/* Apparition en cascade au chargement (delay en ms) */}
        <Reveal
          as="h1"
          id="profile-name"
          className="text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
        >
          {t.hero.greeting} <span className="text-primary">Jarfino</span>
        </Reveal>
        <Reveal as="p" delay={120} className="mt-3 text-xl font-semibold sm:text-2xl">
          {t.hero.role}
        </Reveal>
        <Reveal as="p" delay={240} className="mx-auto mt-5 max-w-2xl text-pretty leading-relaxed text-foreground/80 sm:text-lg">
          {t.hero.bio}
        </Reveal>
        {/* Passions : séparées de la présentation par un petit trait d'accent et mises en italique */}
        <Reveal
          as="p"
          delay={320}
          className="mx-auto mt-6 max-w-2xl italic text-foreground/75 before:mx-auto before:mb-5 before:block before:h-0.5 before:w-12 before:rounded-full before:bg-primary/60"
        >
          {t.hero.hobbies}
        </Reveal>

        <Reveal delay={420} className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="#projects"
            className="hero-action bg-slate-900 text-white shadow-lg hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
          >
            <Eye aria-hidden="true" />
            {t.hero.projects}
          </a>
          <Link
            to="/themes"
            className="hero-action border-2 border-slate-200 bg-white/60 text-slate-700 shadow-sm backdrop-blur hover:border-primary dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-primary"
          >
            <Palette aria-hidden="true" />
            {t.hero.themes}
          </Link>
          <a
            href={`${import.meta.env.BASE_URL}Jarfino_HOUNGBADJI.pdf`}
            download="Jarfino_HOUNGBADJI.pdf"
            className="hero-action bg-emerald-700 text-white shadow-lg hover:bg-emerald-800"
          >
            <Download aria-hidden="true" />
            {t.hero.cv}
          </a>
        </Reveal>
        <Reveal as="ul" delay={520} aria-label={t.hero.socials} className="mt-8 flex items-center justify-center gap-2">
          {socialLinks.map((link) => {
            const { label, href, icon: Icon } = link;
            const external = !href.startsWith("mailto:");
            return (
              <li key={label}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="block rounded-lg p-2 text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                >
                  <Icon className="size-5" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
};
