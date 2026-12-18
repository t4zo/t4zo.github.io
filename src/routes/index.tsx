import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, Code2, Compass, Layers, ShieldCheck } from 'lucide-react'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectDialog } from '../components/ProjectDialog'
import { WorkbenchBento } from '../components/WorkbenchBento'
import {
  FEATURED_PROJECTS,
  LAB_CATEGORIES,
  LAB_PROJECTS,
  type Project,
  type ProjectCategory,
} from '../data/projects'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const PRINCIPLES = [
  {
    code: '01 · Código é pra gente ler',
    icon: Code2,
    title: 'Menos malabarismo, mais clareza',
    body: 'O computador entende até código minificado. Arquitetura boa é aquela que o seu "eu" de sexta-feira às 17h entende em cinco minutos sem abrir três abas de documentação.',
  },
  {
    code: '02 · Acessibilidade não é enfeite',
    icon: ShieldCheck,
    title: 'WCAG 2.2 desde o primeiro commit',
    body: 'Teclado funcionando, contraste honesto, HTML semântico e respeito ao prefers-reduced-motion. Padrão internacional não é tarefa "pra fase 2" — é parte do acabamento.',
  },
  {
    code: '03 · Informal no papo, rigoroso na entrega',
    icon: Compass,
    title: 'Zero ego, olho clínico em UX',
    body: 'Conversa leve e feedback direto, mas com tipagem forte, cuidado com Core Web Vitals e obsessão por aqueles detalhes de interface que ninguém pediu e todo mundo sente.',
  },
] as const

function HomePage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [activeCategory, setActiveCategory] = useState<'Todos' | ProjectCategory>(
    'Todos',
  )

  const filteredLabProjects =
    activeCategory === 'Todos'
      ? LAB_PROJECTS
      : LAB_PROJECTS.filter((project) => project.category === activeCategory)

  return (
    <main>
      <WorkbenchBento />

      {/* Featured Projects Editorial Bento */}
      <section
        id="projetos"
        aria-labelledby="projetos-heading"
        className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14"
      >
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-label text-xs font-medium uppercase tracking-widest text-[var(--accent-primary)]">
              Seleção principal · 01 — 04
            </p>
            <h2
              id="projetos-heading"
              className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Projetos que já foram pro mundo real
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            Clique em <strong>Detalhes</strong> para abrir o cardápio técnico completo ou visite a versão no ar.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={setSelectedProject}
              priority={index === 0}
              layout="bento"
            />
          ))}
        </div>
      </section>

      {/* Philosophy / Bastidores */}
      <section
        id="sobre"
        aria-labelledby="sobre-heading"
        className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14"
      >
        <div className="mb-8">
          <p className="font-mono-label text-xs font-medium uppercase tracking-widest text-[var(--accent-teal)]">
            Bastidores & Filosofia
          </p>
          <h2
            id="sobre-heading"
            className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Como eu gosto de trabalhar (sem juridiquês)
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRINCIPLES.map((item) => {
            const Icon = item.icon
            return (
              <article key={item.code} className="zine-card flex flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-label text-xs font-medium text-[var(--accent-primary)]">
                    {item.code}
                  </span>
                  <Icon
                    className="h-5 w-5 text-[var(--text-secondary)]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.body}
                </p>
              </article>
            )
          })}
        </div>
      </section>

      {/* Lab & Historical Archive */}
      <section
        id="laboratorio"
        aria-labelledby="laboratorio-heading"
        className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14"
      >
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2">
              <Layers
                className="h-4 w-4 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span className="font-mono-label text-xs font-medium uppercase tracking-widest text-[var(--accent-primary)]">
                Baú & Laboratório · 05 — 09
              </span>
            </div>
            <h2
              id="laboratorio-heading"
              className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Experimentos, projetos cívicos & relíquias
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
              Todo dev tem um baú com ideias que ensinaram alguma coisa valiosa no caminho — aqui estão as minhas, restauradas com o mesmo carinho.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <div
              role="group"
              aria-label="Filtrar projetos do laboratório por categoria"
              className="flex flex-wrap gap-2"
            >
              {LAB_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[44px] rounded-full border px-4 font-mono-label text-xs font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
            <p
              aria-live="polite"
              className="font-mono-label text-xs text-[var(--text-muted)]"
            >
              Mostrando {filteredLabProjects.length}{' '}
              {filteredLabProjects.length === 1 ? 'projeto' : 'projetos'}
              {activeCategory !== 'Todos' ? ` em ${activeCategory}` : ''}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredLabProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={setSelectedProject}
              layout="grid"
            />
          ))}
        </div>
      </section>

      {/* Conversational Closing CTA */}
      <section
        aria-labelledby="cta-heading"
        className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14"
      >
        <div className="zine-card flex flex-col items-start justify-between gap-6 bg-[var(--bg-surface-alt)] p-8 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="font-mono-label text-xs font-medium uppercase tracking-widest text-[var(--accent-primary)]">
              Próximo capítulo
            </p>
            <h2
              id="cta-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Tem um produto pra tirar do papel ou um time precisando de reforço?
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              Prometo responder mais rápido que um <code className="font-mono-label text-sm">npm install</code> em rede limpa.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link to="/contact" className="zine-btn-primary">
              <span>Bora conversar</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="https://github.com/t4zo"
              target="_blank"
              rel="noopener noreferrer"
              className="zine-btn-secondary"
            >
              <span>Ver código no GitHub</span>
            </a>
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
