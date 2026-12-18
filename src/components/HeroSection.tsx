import {
  type CSSProperties,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight, Pause, Play, RotateCw } from 'lucide-react'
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
  const [isPaused, setIsPaused] = useState(false)
  const [isInteracting, setIsInteracting] = useState(false)
  const [allowsMotion, setAllowsMotion] = useState(false)

  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const tiltRafRef = useRef<number | null>(null)
  const spotRafRef = useRef<number | null>(null)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const syncMotion = () => setAllowsMotion(motionQuery.matches)
    syncMotion()
    motionQuery.addEventListener('change', syncMotion)
    return () => {
      motionQuery.removeEventListener('change', syncMotion)
      if (tiltRafRef.current !== null) {
        window.cancelAnimationFrame(tiltRafRef.current)
      }
      if (spotRafRef.current !== null) {
        window.cancelAnimationFrame(spotRafRef.current)
      }
    }
  }, [])

  const isAutoPlaying = allowsMotion && !isPaused && !isInteracting

  useEffect(() => {
    if (!isAutoPlaying || projects.length <= 1) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length)
    }, 4200)
    return () => window.clearInterval(timer)
  }, [isAutoPlaying, projects.length, activeIndex])

  function shuffleNext() {
    setActiveIndex((prev) => (prev + 1) % projects.length)
  }

  function handleSectionPointerMove(event: PointerEvent<HTMLElement>) {
    if (!allowsMotion) return
    const section = sectionRef.current
    if (!section) return
    const rect = section.getBoundingClientRect()
    const xPct = (((event.clientX - rect.left) / rect.width) * 100).toFixed(1)
    const yPct = (((event.clientY - rect.top) / rect.height) * 100).toFixed(1)

    if (spotRafRef.current !== null) {
      window.cancelAnimationFrame(spotRafRef.current)
    }
    spotRafRef.current = window.requestAnimationFrame(() => {
      section.style.setProperty('--spot-x', `${xPct}%`)
      section.style.setProperty('--spot-y', `${yPct}%`)
    })
  }

  function handleDeckPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!allowsMotion) return
    const stage = stageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    const normX = (event.clientX - rect.left) / rect.width - 0.5
    const normY = (event.clientY - rect.top) / rect.height - 0.5

    if (tiltRafRef.current !== null) {
      window.cancelAnimationFrame(tiltRafRef.current)
    }
    tiltRafRef.current = window.requestAnimationFrame(() => {
      stage.style.setProperty('--tilt-x', `${(normX * 8).toFixed(2)}deg`)
      stage.style.setProperty('--tilt-y', `${(-normY * 7).toFixed(2)}deg`)
    })
  }

  function handleDeckPointerLeave() {
    setIsInteracting(false)
    const stage = stageRef.current
    if (!stage) return
    if (tiltRafRef.current !== null) {
      window.cancelAnimationFrame(tiltRafRef.current)
    }
    stage.style.setProperty('--tilt-x', '0deg')
    stage.style.setProperty('--tilt-y', '0deg')
  }

  const activeProject = projects[activeIndex] ?? projects[0]

  return (
    <section
      ref={sectionRef}
      aria-labelledby="main-title"
      onPointerMove={handleSectionPointerMove}
      className="relative overflow-hidden"
    >
      {/* Ambient architectural grid & drifting spotlight aura */}
      <div
        aria-hidden="true"
        className="hero-stage-bg pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="hero-aura-orb pointer-events-none absolute -top-16 right-[10%] h-72 w-72 rounded-full bg-[var(--accent-primary)]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Open Editorial Hero Column */}
          <div className="lg:col-span-7">
            <h1
              id="main-title"
              tabIndex={-1}
              className="hero-beat-1 font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem]"
            >
              Transformo problemas complexos em interfaces que{' '}
              <span className="relative inline-block font-serif-editorial font-normal italic text-[var(--accent-primary)]">
                dão gosto de usar.
                <svg
                  viewBox="0 0 300 14"
                  fill="none"
                  aria-hidden="true"
                  className="hero-ink-underline pointer-events-none absolute -bottom-1.5 left-0 w-full text-[var(--accent-primary)]"
                >
                  <path
                    d="M3 10.5C88 3.5 204 2.5 297 8.5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="hero-beat-2 mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Sou Tácio Campos, engenheiro de software desde 2016. Construo produtos digitais rápidos, acessíveis e fáceis de manter — do primeiro rascunho até a produção.
            </p>

            <div className="hero-beat-3 mt-8 flex flex-wrap items-center gap-6">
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
          <div
            className="hero-beat-4 lg:col-span-5"
            onMouseEnter={() => setIsInteracting(true)}
            onMouseLeave={handleDeckPointerLeave}
            onFocusCapture={() => setIsInteracting(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setIsInteracting(false)
              }
            }}
          >
            <div className="hero-deck-float">
              <div
                ref={stageRef}
                onPointerMove={handleDeckPointerMove}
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
                        'translate3d(calc(12px * var(--fan, 1)), calc(-10px * var(--fan, 1)), -30px) rotate(calc(2.6deg * var(--fan, 1)))',
                    }
                  } else if (offset === 2) {
                    cardStyle = {
                      zIndex: 10,
                      opacity: 0.72,
                      transform:
                        'translate3d(calc(-10px * var(--fan, 1)), calc(-18px * var(--fan, 1)), -60px) rotate(calc(-2.2deg * var(--fan, 1)))',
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
            </div>

            {/* Auto-cycle progress bar */}
            <div
              aria-hidden="true"
              className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-[var(--border-subtle)]"
            >
              <div
                key={`${activeIndex}-${isAutoPlaying ? 'run' : 'hold'}`}
                className={`hero-deck-progress h-full bg-[var(--accent-primary)] ${
                  isAutoPlaying
                    ? 'hero-deck-progress-active'
                    : 'scale-x-0 opacity-0'
                }`}
              />
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <p
                aria-live="polite"
                className="m-0 font-mono-label text-xs text-[var(--text-muted)]"
              >
                {activeProject.indexLabel} / 0{projects.length} —{' '}
                <span className="font-medium text-[var(--text-primary)]">
                  {activeProject.title}
                </span>
              </p>

              <div className="flex items-center gap-3.5">
                {allowsMotion ? (
                  <button
                    type="button"
                    onClick={() => setIsPaused((prev) => !prev)}
                    aria-label={
                      isPaused
                        ? 'Retomar rotação automática dos projetos'
                        : 'Pausar rotação automática dos projetos'
                    }
                    className="inline-flex min-h-[44px] items-center gap-1 border-0 bg-transparent p-0 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    {isPaused ? (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Animar</span>
                      </>
                    ) : (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pausar</span>
                      </>
                    )}
                  </button>
                ) : null}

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
      </div>
    </section>
  )
}
