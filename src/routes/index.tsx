import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { HeroSection } from '../components/HeroSection'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectDialog } from '../components/ProjectDialog'
import { PROJECTS, type Project } from '../data/projects'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const PROCESS_PILLARS = [
  {
    numeral: 'I.',
    title: 'Arquitetura que não trava o time',
    description:
      'Código tipado, rotas previsíveis e componentes pequenos para facilitar a manutenção meses depois.',
    footer: 'React · TypeScript · TanStack',
  },
  {
    numeral: 'II.',
    title: 'Rápido na primeira visita',
    description:
      'HTML enxuto, imagens dimensionadas e animações na GPU para abrir sem engasgo em qualquer tela.',
    footer: 'SSR · Prerender · Core Web Vitals',
  },
  {
    numeral: 'III.',
    title: 'Acessível desde o rascunho',
    description:
      'Navegação por teclado, foco visível e contraste testado entram junto com o layout, não depois.',
    footer: 'WCAG 2.2 · HTML Semântico',
  },
] as const

function HomePage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <main>
      <HeroSection
        projects={PROJECTS}
        onInspectProject={setSelectedProject}
      />

      {/* Selected Projects */}
      <section
        id="projetos"
        aria-labelledby="projetos-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="border-t border-[var(--border-subtle)] py-16 sm:py-24">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="projetos-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Projetos selecionados
            </h2>
            <span className="font-mono-label text-xs text-[var(--text-muted)]">
              2018 — 2026
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {PROJECTS.map((project, index) => (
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

      {/* Architectural 3-Column Hairline Poster Matrix */}
      <section
        id="sobre"
        aria-labelledby="sobre-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="border-t border-[var(--border-subtle)] py-16 sm:py-24">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <h2
                id="sobre-heading"
                className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Menos burocracia, mais{' '}
                <span className="font-serif-editorial font-normal italic text-[var(--accent-primary)]">
                  produto funcionando.
                </span>
              </h2>
            </div>

            <p className="m-0 max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Em dez anos construindo para web e mobile, aprendi que software bom nasce quando engenharia e design conversam cedo — sem empurrar complexidade para quem vai usar.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {PROCESS_PILLARS.map((pillar, index) => {
              const padClass =
                index === 0
                  ? 'py-8 md:pr-8'
                  : index === 1
                    ? 'py-8 md:px-8'
                    : 'py-8 md:pl-8'

              return (
                <article
                  key={pillar.numeral}
                  className={`flex flex-col justify-between ${padClass}`}
                >
                  <div>
                    <span className="font-serif-editorial text-3xl italic text-[var(--accent-primary)]">
                      {pillar.numeral}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                  </div>

                  <p className="mt-6 mb-0 font-mono-label text-xs text-[var(--text-muted)]">
                    {pillar.footer}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Open Editorial Closing CTA (No GitHub link) */}
      <section
        aria-labelledby="cta-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="border-t border-[var(--border-subtle)] py-20 sm:py-28">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <h2
                id="cta-heading"
                className="font-display text-3xl leading-[1.08] font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl"
              >
                Tem uma ideia boa pra{' '}
                <span className="font-serif-editorial font-normal italic text-[var(--accent-primary)]">
                  tirar do papel?
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                Seja para um projeto novo ou para somar no seu time de engenharia, bora conversar.
              </p>
            </div>

            <div className="shrink-0">
              <Link to="/contact" className="zine-btn-primary">
                <span>Mandar mensagem</span>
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
