import { ArrowUpRight, Eye } from 'lucide-react'
import type { Project } from '../data/projects'

type ProjectCardProps = {
  project: Project
  onInspect: (project: Project) => void
  priority?: boolean
  layout?: 'bento' | 'grid'
}

export function ProjectCard({
  project,
  onInspect,
  priority = false,
  layout = 'bento',
}: ProjectCardProps) {
  const spanClass =
    layout === 'bento'
      ? project.bentoSpan === 'wide'
        ? 'lg:col-span-7'
        : 'lg:col-span-5'
      : ''

  return (
    <article
      className={`zine-card zine-card-interactive reveal-card flex flex-col overflow-hidden ${spanClass}`}
    >
      {/* Editorial browser-like header strip */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="font-mono-label text-xs font-medium text-[var(--accent-primary)]">
            {project.indexLabel}
          </span>
          <span className="font-mono-label text-xs text-[var(--text-secondary)]">
            {project.badge}
          </span>
        </div>

        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full border border-[var(--border-strong)]/40 bg-[var(--bg-surface)]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[var(--border-strong)]/40 bg-[var(--bg-surface)]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[var(--border-strong)]/40 bg-[var(--accent-primary)]/80" />
        </div>
      </div>

      {/* Framed Project Image */}
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] ${
          project.imageFit === 'contain'
            ? 'flex items-center justify-center bg-[#F4F0E8] p-6'
            : 'bg-[var(--bg-surface-alt)]'
        }`}
      >
        <img
          src={project.image}
          alt={project.alt}
          width={project.width}
          height={project.height}
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? undefined : 'lazy'}
          decoding="async"
          className={
            project.imageFit === 'contain'
              ? 'max-h-full w-auto max-w-full object-contain'
              : 'h-full w-full object-cover object-top transition-transform duration-500'
          }
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            {project.title}
          </h3>
          <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
            {project.tagline}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>
        </div>

        <div className="mt-5">
          <ul
            role="list"
            className="m-0 mb-5 flex flex-wrap gap-1.5 p-0 list-none"
          >
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-2.5 py-0.5 font-mono-label text-[11px] text-[var(--text-secondary)]"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="zine-btn-secondary flex-1 sm:flex-none"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>
                Detalhes{' '}
                <span className="visually-hidden">de {project.title}</span>
              </span>
            </button>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="zine-btn-primary flex-1 sm:flex-none"
            >
              <span>
                Visitar{' '}
                <span className="visually-hidden">
                  {project.title} (abre em nova aba)
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
