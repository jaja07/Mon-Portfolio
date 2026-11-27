import { Link } from "react-router-dom";
import { categories } from "@/data/categories";
import { useLanguage } from "@/i18n/language-context";
import { GithubIcon } from "./icons/BrandIcons";
import { ProjectVisual } from "./ProjectVisual";
import { Badge } from "./ui/Badge";

// Carte en verre dépoli transparent qui flotte doucement ; elle devient pleine (et s'immobilise) au survol.
// `index` décale le flottement de chaque carte pour qu'elles ne bougent pas toutes en même temps.
export function ProjectCard({ project, index = 0 }) {
  const { lang, t } = useLanguage();
  const category = categories[project.category];

  return (
    <article
      style={{ animationDelay: `${-index * 1.7}s` }}
      className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/60 bg-white/35 shadow-lg shadow-slate-900/10 backdrop-blur-md transition duration-300 hover:border-white hover:bg-white hover:shadow-2xl hover:[animation-play-state:paused] motion-safe:animate-float motion-safe:hover:-translate-y-1 dark:border-white/10 dark:bg-slate-900/35 dark:shadow-black/30 dark:hover:border-slate-700 dark:hover:bg-slate-900"
    >
      <div className="aspect-video overflow-hidden">
        <ProjectVisual project={project} className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
          <h3 className="text-lg leading-tight font-bold">
            <Link
              to={`/projets/${project.slug}`}
              className="after:absolute after:inset-0 group-hover:text-primary focus-visible:after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-primary focus-visible:after:ring-inset"
            >
              {project.name}
            </Link>
          </h3>
          <Badge tone="custom" className={category.badge}>{category.label[lang]}</Badge>
        </div>
        <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-200">{project.tagline[lang]}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.cardTags.map((tag) => <Badge key={tag}>{tag}</Badge>)}
          </div>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.projects.repo(project.name)}
            className="relative z-10 -m-1.5 shrink-0 rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <GithubIcon className="size-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
