import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/projects'
import { useMessages } from '../i18n/locale'
import { Technologies } from './Technologies'

type ProjectCardProps = {
  project: Project
  onInspect: (project: Project) => void
  priority?: boolean
}

export function ProjectCard({
  project,
  onInspect,
  priority = false,
}: ProjectCardProps) {
  const t = useMessages().projects
  const isCompact = project.bentoSpan === 'compact'
  const spanClass = isCompact ? 'lg:col-span-5' : 'lg:col-span-7'

  return (
    <article
      className={`group zine-card project-surface reveal-card flex flex-col overflow-hidden ${spanClass}`}
    >
      <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
        <img
          src={project.image}
          alt={project.alt}
          width={project.width}
          height={project.height}
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? undefined : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-1 flex-col">
          <p className="m-0 font-mono-label text-xs text-[var(--text-muted)]">
            {project.indexLabel} · {project.context}
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>

          {isCompact ? (
            <ul
              role="list"
              className="m-0 mt-4 space-y-1.5 border-t border-[var(--border-subtle)]/60 pt-3.5 p-0 list-none"
            >
              {project.highlights.slice(0, 2).map((item) => (
                <li
                  key={item}
                  className="flex items-baseline gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono-label text-[var(--accent-primary)]"
                  >
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <Technologies
            items={project.technologies}
            className="mt-auto pt-4 text-[11px]"
          />
        </div>

        <div className="mt-4 flex items-center gap-5 border-t border-[var(--border-subtle)] pt-4">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="editorial-link border-0 bg-transparent p-0 text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
          >
            <span>
              {t.details}{' '}
              <span className="visually-hidden">
                {t.detailsOf(project.title)}
              </span>
            </span>
          </button>

          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link ml-auto gap-1 text-sm font-semibold text-[var(--accent-primary)]"
            >
              <span>
                {t.visit}{' '}
                <span className="visually-hidden">
                  {t.visitOf(project.title)}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}
