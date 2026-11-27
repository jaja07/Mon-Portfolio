import { useEffect } from "react";
import { ArrowLeft, ArrowRight, Calendar, Check, MapPin, UserRound } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { ProjectVisual } from "@/components/ProjectVisual";
import { PreferenceControls } from "@/components/PreferenceControls";
import { Badge } from "@/components/ui/Badge";
import { categories } from "@/data/categories";
import { getProjectBySlug, projects } from "@/data/projects";
import { useLanguage } from "@/i18n/language-context";

function ProjectSection({ title, children }) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function ProjectContent({ project }) {
  const { lang, t } = useLanguage();
  const category = categories[project.category];
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];
  const metadata = [
    { label: t.project.period, icon: Calendar, value: project.period[lang] },
    { label: t.project.context, icon: MapPin, value: project.context[lang] },
    { label: t.project.role, icon: UserRound, value: project.role[lang] },
  ];

  return (
    <article>
      <header className="mt-6">
        <Badge tone="custom" className={category.badge}>{category.label[lang]}</Badge>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-5xl">{project.name}</h1>
        <p className="mt-2 text-lg text-foreground/75">{project.tagline[lang]}</p>
      </header>

      <div className="mt-8 aspect-[16/7] overflow-hidden rounded-2xl border border-border shadow-sm">
        <ProjectVisual project={project} />
      </div>

      <dl className="mt-8 grid gap-4 sm:grid-cols-3">
        {metadata.map((item) => (
          <div key={item.label} className="rounded-xl border border-border bg-card p-4">
            <dt className="flex items-center gap-2 font-mono text-xs tracking-wide text-foreground/65 uppercase">
              <item.icon className="size-4" aria-hidden="true" />
              {item.label}
            </dt>
            <dd className="mt-2 text-sm text-foreground/85">{item.value}</dd>
          </div>
        ))}
      </dl>

      <ProjectSection title={t.project.overview}>
        <div className="space-y-4 leading-relaxed text-foreground/80">
          {project.overview[lang].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </ProjectSection>

      {project.metrics?.length > 0 && (
        <ProjectSection title={t.project.results}>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label[lang]} className="flex flex-col-reverse items-center gap-1 rounded-2xl border border-border bg-card p-5 text-center">
                <dt className="text-xs text-foreground/70">{metric.label[lang]}</dt>
                <dd className="text-2xl font-bold">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </ProjectSection>
      )}

      <ProjectSection title={t.project.architecture}>
        <ol className="grid gap-4 sm:grid-cols-2">
          {project.architecture.map((step, index) => (
            <li key={step.title[lang]} className="rounded-2xl border border-border bg-card p-5">
              <span aria-hidden="true" className="font-mono text-xs font-semibold text-foreground/65">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-1 font-bold">{step.title[lang]}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/75">{step.description[lang]}</p>
            </li>
          ))}
        </ol>
      </ProjectSection>

      <ProjectSection title={t.project.highlights}>
        <ul className="space-y-2.5">
          {project.highlights[lang].map((highlight) => (
            <li key={highlight} className="flex gap-3 text-foreground/80">
              <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
              {highlight}
            </li>
          ))}
        </ul>
      </ProjectSection>

      <ProjectSection title={t.project.stack}>
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((technology) => (
            <li key={technology}><Badge className="px-2.5 py-1 text-sm">{technology}</Badge></li>
          ))}
        </ul>
      </ProjectSection>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href={project.repoUrl} target="_blank" rel="noreferrer noopener" className="hero-action bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100">
          <GithubIcon />
          {t.project.viewCode}
        </a>
        <Link to={`/projets/${nextProject.slug}`} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-center text-sm font-medium hover:border-primary">
          {t.project.next} — {nextProject.name}
          <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function ProjectDetail() {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = project
      ? `${project.name} — ${project.tagline[lang]} | Jarfino Houngbadji`
      : `${t.project.notFoundTitle} | Jarfino Houngbadji`;
    return () => { document.title = previousTitle; };
  }, [project, lang, t]);

  return (
    <main className="min-h-svh bg-background text-left text-foreground">
      <PreferenceControls className="fixed top-4 right-4 z-50 rounded-full bg-background/80 p-1 backdrop-blur" />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <Link to="/#projects" className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-foreground/75 hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t.project.back}
        </Link>
        {project ? (
          <ProjectContent project={project} />
        ) : (
          <div className="mt-6">
            <h1 className="text-3xl font-bold">{t.project.notFoundTitle}</h1>
            <p className="mt-3 text-foreground/75">{t.project.notFoundText}</p>
          </div>
        )}
      </div>
    </main>
  );
}
