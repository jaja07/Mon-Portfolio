import { cn } from '@/lib/utils'
import { useLanguage } from '@/i18n/language-context'
import { ProjectCover } from './ProjectCover'

export function ProjectVisual({ project, className }) {
  const { lang } = useLanguage()

  if (!project.image) {
    return <ProjectCover category={project.category} name={project.name} className={className} />
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}${project.image.replace(/^\//, '')}`}
      alt={project.tagline[lang]}
      loading="lazy"
      decoding="async"
      className={cn('h-full w-full object-cover', className)}
    />
  )
}
