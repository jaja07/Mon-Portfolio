import { useState } from "react";
import { Search } from "lucide-react";
import { categories } from "@/data/categories";
import { projects } from "@/data/projects";
import { useLanguage } from "@/i18n/language-context";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";

function normalizeSearch(text) {
  return text.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

export function ProjectsSection() {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState("");
  const needle = normalizeSearch(query);
  // La recherche porte sur les textes de la langue affichée, plus le nom et la stack.
  const visibleProjects = needle ? projects.filter((project) => {
    const searchableText = [
      project.name,
      project.tagline[lang],
      project.summary[lang],
      categories[project.category].label[lang],
      ...project.stack,
    ].join(" ");
    return normalizeSearch(searchableText).includes(needle);
  }) : projects;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative mx-auto max-w-7xl scroll-mt-20 px-4 py-16 text-left sm:px-6 lg:px-8"
    >
      <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="projects-title" className="text-3xl font-bold tracking-tight md:text-4xl">{t.projects.title}</h2>
        <label className="relative block w-full lg:w-96">
          <span className="sr-only">{t.projects.searchLabel}</span>
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.projects.searchPlaceholder}
            className="h-12 w-full rounded-2xl border-2 border-slate-200 bg-white pr-4 pl-12 font-medium text-slate-900 shadow-sm outline-none placeholder:text-slate-500 focus:border-primary focus:ring-4 focus:ring-primary/15 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-primary"
          />
        </label>
      </Reveal>
      <p role="status" className="sr-only">
        {t.projects.count(visibleProjects.length)}
      </p>
      {visibleProjects.length > 0 ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 3) * 120}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 py-16 text-center dark:border-slate-700">
          <p>{t.projects.empty}</p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="hero-action mt-4 border border-border bg-card hover:border-primary"
          >
            {t.projects.reset}
          </button>
        </div>
      )}
    </section>
  );
}
