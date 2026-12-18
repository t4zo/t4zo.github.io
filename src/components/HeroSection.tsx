import {
  type CSSProperties,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight, RotateCw } from 'lucide-react'
import type { Project } from '../data/projects'

type HeroSectionProps = {
  projects: Project[]
  onInspectProject: (project: Project) => void
}

export function HeroSection({
  projects,
  onInspectProject,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [bahiaTime, setBahiaTime] = useState<string>('--:--')
  const stageRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Bahia',
      hour: '2-digit',
      minute: '2-digit',
    })
    const updateClock = () => setBahiaTime(formatter.format(new Date()))
    updateClock()
    const interval = window.setInterval(updateClock, 30_000)
    return () => {
      window.clearInterval(interval)
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  function shuffleNext() {
    setActiveIndex((prev) => (prev + 1) % projects.length)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    ) {
      return
    }
    const stage = stageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    const normX = (event.clientX - rect.left) / rect.width - 0.5
    const normY = (event.clientY - rect.top) / rect.height - 0.5

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
    }
    rafRef.current = window.requestAnimationFrame(() => {
      stage.style.setProperty('--tilt-x', `${(normX * 7).toFixed(2)}deg`)
      stage.style.setProperty('--tilt-y', `${(-normY * 6).toFixed(2)}deg`)
    })
  }

  function handlePointerLeave() {
    const stage = stageRef.current
    if (!stage) return
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
    }
    stage.style.setProperty('--tilt-x', '0deg')
    stage.style.setProperty('--tilt-y', '0deg')
  }

  const activeProject = projects[activeIndex] ?? projects[0]

  return (
    <section
      aria-labelledby="main-title"
      className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-24"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        {/* Open Editorial Hero Column */}
        <div className="lg:col-span-7">
          <p className="hero-beat-1 m-0 font-mono-label text-xs tracking-wide text-[var(--text-muted)]">
            Juazeiro, BA · {bahiaTime} BRT
          </p>

          <h1
            id="main-title"
            tabIndex={-1}
            className="hero-beat-2 mt-4 font-display text-4xl leading-[1.05] font-extrabold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-[3.75rem]"
          >
            Software bem feito,{' '}
            <span className="relative inline-block font-serif-editorial font-normal italic text-[var(--accent-primary)]">
              sem gravata
              <svg
                viewBox="0 0 220 12"
                fill="none"
                aria-hidden="true"
                className="hero-ink-underline pointer-events-none absolute -bottom-1 left-0 w-full text-[var(--accent-primary)]"
              >
                <path
                  d="M3 9.5C62 3.5 148 2.5 217 8"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            e sem drama.
          </h1>

          <p className="hero-beat-3 mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Sou Tácio Campos, engenheiro de software desde 2016 criando produtos rápidos e acessíveis — de pagamentos nos EUA e Europa a apps de comunicação infantil.
          </p>

          <div className="hero-beat-4 mt-8 flex flex-wrap items-center gap-6">
            <a href="#projetos" className="zine-btn-primary">
              <span>Ver projetos</span>
            </a>

            <Link
              to="/contact"
              className="editorial-link gap-1.5 text-sm font-semibold text-[var(--text-primary)]"
            >
              <span>Entrar em contato</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Interactive 3D Stacked Print Deck */}
        <div className="hero-beat-3 lg:col-span-5">
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="hero-deck-stage relative aspect-[16/10] w-full select-none"
          >
            {projects.map((project, index) => {
              const offset =
                (index - activeIndex + projects.length) % projects.length
              const isFront = offset === 0

              let cardStyle: CSSProperties
              if (offset === 0) {
                cardStyle = {
                  zIndex: 30,
                  opacity: 1,
                  transform:
                    'rotateX(var(--tilt-y, 0deg)) rotateY(var(--tilt-x, 0deg)) translate3d(0, 0, 0) rotate(0deg)',
                }
              } else if (offset === 1) {
                cardStyle = {
                  zIndex: 20,
                  opacity: 0.92,
                  transform:
                    'translate3d(calc(12px * var(--fan, 1)), calc(-10px * var(--fan, 1)), -30px) rotate(calc(2.5deg * var(--fan, 1)))',
                }
              } else if (offset === 2) {
                cardStyle = {
                  zIndex: 10,
                  opacity: 0.72,
                  transform:
                    'translate3d(calc(-10px * var(--fan, 1)), calc(-18px * var(--fan, 1)), -60px) rotate(calc(-2deg * var(--fan, 1)))',
                }
              } else {
                cardStyle = {
                  zIndex: 5,
                  opacity: 0,
                  transform: 'translate3d(0, -22px, -90px) scale(0.95)',
                }
              }

              return (
                <div
                  key={project.id}
                  onClick={isFront ? shuffleNext : undefined}
                  aria-hidden={!isFront}
                  style={cardStyle}
                  className={`hero-deck-card absolute inset-0 overflow-hidden rounded-2xl border border-[var(--border-strong)]/25 bg-[var(--bg-surface)] shadow-xl ${
                    isFront ? 'cursor-pointer' : 'pointer-events-none'
                  }`}
                >
                  <img
                    src={project.image}
                    alt={isFront ? project.alt : ''}
                    width={project.width}
                    height={project.height}
                    fetchPriority={index === 0 ? 'high' : undefined}
                    loading={index === 0 ? undefined : 'eager'}
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              )
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p
              aria-live="polite"
              className="m-0 font-mono-label text-xs text-[var(--text-muted)]"
            >
              {activeProject.indexLabel} / 0{projects.length} —{' '}
              <span className="font-medium text-[var(--text-primary)]">
                {activeProject.title}
              </span>
            </p>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={shuffleNext}
                aria-label="Mostrar próximo projeto na pilha"
                className="inline-flex min-h-[44px] items-center gap-1.5 border-0 bg-transparent p-0 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Próximo</span>
              </button>

              <button
                type="button"
                onClick={() => onInspectProject(activeProject)}
                className="editorial-link border-0 bg-transparent p-0 text-xs font-semibold text-[var(--accent-primary)] cursor-pointer"
              >
                <span>
                  Detalhes{' '}
                  <span className="visually-hidden">
                    de {activeProject.title}
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
