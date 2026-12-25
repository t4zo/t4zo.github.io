import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { HeroSection } from '../components/HeroSection'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectDialog } from '../components/ProjectDialog'
import { type Project, getProjects } from '../data/projects'
import { useLocale, useMessages } from '../i18n/locale'
import { PATHS } from '../i18n/paths'

export function HomePage() {
  const locale = useLocale()
  const t = useMessages()
  const projects = getProjects(locale)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <main>
      <HeroSection
        projects={projects}
        onInspectProject={setSelectedProject}
      />

      {/* Selected Projects */}
      <section
        id={t.projects.anchor}
        aria-labelledby="projetos-heading"
        className="bg-[var(--bg-section-projects)]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="projetos-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              {t.projects.title}
            </h2>
            <span className="font-mono-label text-xs text-[var(--text-muted)]">
              2018 — 2026
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                onInspect={setSelectedProject}
                priority={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Swiss Editorial Sobre: 3+9 Lead & 3+4+5 Horizontal Ledger */}
      <section
        id={t.about.anchor}
        aria-labelledby="sobre-heading"
        className="border-y border-[var(--border-subtle)] bg-[var(--bg-section-about)]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
            <div className="lg:col-span-3">
              <h2
                id="sobre-heading"
                className="m-0 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                {t.about.title}
              </h2>
              <p className="m-0 mt-1.5 font-mono-label text-xs text-[var(--text-muted)]">
                {t.about.since}
              </p>
            </div>

            <div className="lg:col-span-9">
              <p className="m-0 font-display text-xl leading-[1.35] font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl lg:text-[1.75rem]">
                {t.about.lead}{' '}
                <span className="font-normal text-[var(--text-secondary)]">
                  {t.about.leadSecondary}{' '}
                </span>
                <span className="font-serif-editorial font-normal italic text-[var(--accent-primary)]">
                  {t.about.leadAccent}
                </span>
              </p>
            </div>
          </div>

          <dl className="m-0 mt-12 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {t.about.chapters.map((chapter, index) => (
              <div
                key={chapter.tag}
                className="group relative grid grid-cols-1 gap-2 py-6 sm:py-7 lg:grid-cols-12 lg:items-baseline lg:gap-8 before:pointer-events-none before:absolute before:-top-px before:left-0 before:h-[1.5px] before:w-full before:origin-left before:scale-x-0 before:bg-[var(--accent-primary)] before:transition-transform before:duration-300 motion-safe:hover:before:scale-x-100"
              >
                <dt className="flex items-baseline gap-2.5 lg:col-span-3">
                  <span className="font-mono-label text-xs font-medium text-[var(--accent-primary)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono-label text-xs uppercase tracking-wider text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-primary)]">
                    {chapter.tag}
                  </span>
                </dt>

                <dd className="m-0 lg:col-span-4">
                  <span className="block font-display text-lg font-bold tracking-tight text-[var(--text-primary)] transition-transform duration-200 motion-safe:group-hover:translate-x-0.5">
                    {chapter.title}
                  </span>
                </dd>

                <dd className="m-0 text-sm leading-relaxed text-[var(--text-secondary)] lg:col-span-5">
                  {chapter.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Open Editorial Closing CTA (No GitHub link) */}
      <section
        aria-labelledby="cta-heading"
        className="relative overflow-hidden bg-[var(--bg-section-cta)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(560px_circle_at_82%_50%,color-mix(in_srgb,var(--accent-primary)_4%,transparent),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <h2
                id="cta-heading"
                className="font-display text-3xl leading-[1.08] font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl"
              >
                {t.cta.title}{' '}
                <span className="font-serif-editorial font-normal italic text-[var(--accent-primary)]">
                  {t.cta.titleAccent}
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                {t.cta.text}
              </p>
            </div>

            <div className="shrink-0">
              <Link to={PATHS.contact[locale]} className="zine-btn-primary">
                <span>{t.cta.button}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  )
}
