import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { HeroSection } from '../components/HeroSection'
import { GitHubIcon } from '../components/Icons'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectDialog } from '../components/ProjectDialog'
import { PROJECTS, type Project } from '../data/projects'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const WORK_STYLE = [
  {
    number: '01',
    title: 'Simples dura mais',
    description:
      'Prefiro código que qualquer pessoa do time lê numa sexta à tarde sem precisar de mapa.',
  },
  {
    number: '02',
    title: 'Rápido e acessível de fábrica',
    description:
      'Teclado, contraste e carregamento leve entram no primeiro commit — não na lista de "depois a gente vê".',
  },
  {
    number: '03',
    title: 'Papo reto, zero teatro',
    description:
      'Sem juridiquês nas reuniões: alinho cedo, mostro funcionando e cuido dos detalhes que dão orgulho.',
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

      {/* Editorial Split: Jeito de trabalhar */}
      <section
        id="sobre"
        aria-labelledby="sobre-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="border-t border-[var(--border-subtle)] py-16 sm:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="sobre-heading"
                className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Jeito de trabalhar
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                Dez anos escrevendo código para produtos digitais no Brasil, EUA e Europa.
              </p>
              <p className="mt-5 font-mono-label text-xs leading-relaxed text-[var(--text-muted)]">
                React · TypeScript · TanStack · Node.js · Acessibilidade Web
              </p>
            </div>

            <div className="lg:col-span-8">
              <dl className="m-0 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {WORK_STYLE.map((item) => (
                  <div
                    key={item.number}
                    className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                  >
                    <dt className="flex items-baseline gap-3 sm:col-span-5">
                      <span className="font-mono-label text-xs text-[var(--accent-primary)]">
                        {item.number}
                      </span>
                      <span className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {item.title}
                      </span>
                    </dt>
                    <dd className="m-0 text-sm leading-relaxed text-[var(--text-secondary)] sm:col-span-7 sm:text-base">
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Open Editorial Closing CTA */}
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

            <div className="flex shrink-0 flex-wrap items-center gap-6">
              <Link to="/contact" className="zine-btn-primary">
                <span>Mandar mensagem</span>
              </Link>
              <a
                href="https://github.com/t4zo"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link gap-2 text-sm font-semibold text-[var(--text-primary)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub (@t4zo) ↗</span>
              </a>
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
