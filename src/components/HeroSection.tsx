import {
  type CSSProperties,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from 'react'
import { Link } from '@tanstack/react-router'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react'
import type { Project } from '../data/projects'

type HeroSectionProps = {
  projects: Project[]
  onInspectProject: (project: Project) => void
}

type CursorMode = 'default' | 'action' | 'deck'

export function HeroSection({
  projects,
  onInspectProject,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isInteracting, setIsInteracting] = useState(false)
  const [isDeckHovered, setIsDeckHovered] = useState(false)
  const [allowsMotion, setAllowsMotion] = useState(false)
  const [cursorReady, setCursorReady] = useState(false)

  const sectionRef = useRef<HTMLElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  const tiltRafRef = useRef<number | null>(null)
  const cursorRafRef = useRef<number | null>(null)
  const targetPosRef = useRef({ x: 0, y: 0, active: false })
  const ringPosRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')

    const syncCapabilities = () => {
      setAllowsMotion(motionQuery.matches)
      setCursorReady(motionQuery.matches && finePointerQuery.matches)
    }

    syncCapabilities()
    motionQuery.addEventListener('change', syncCapabilities)
    finePointerQuery.addEventListener('change', syncCapabilities)

    return () => {
      motionQuery.removeEventListener('change', syncCapabilities)
      finePointerQuery.removeEventListener('change', syncCapabilities)
      if (tiltRafRef.current !== null) {
        window.cancelAnimationFrame(tiltRafRef.current)
      }
      if (cursorRafRef.current !== null) {
        window.cancelAnimationFrame(cursorRafRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!cursorReady && cursorRafRef.current !== null) {
      window.cancelAnimationFrame(cursorRafRef.current)
      cursorRafRef.current = null
    }
  }, [cursorReady])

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

  function startRingLoop() {
    if (cursorRafRef.current !== null) return
    const step = () => {
      const target = targetPosRef.current
      const current = ringPosRef.current
      const ring = ringRef.current
      if (!ring || !target.active) {
        cursorRafRef.current = null
        return
      }
      current.x += (target.x - current.x) * 0.22
      current.y += (target.y - current.y) * 0.22
      ring.style.transform = `translate3d(${current.x.toFixed(1)}px, ${current.y.toFixed(1)}px, 0)`
      cursorRafRef.current = window.requestAnimationFrame(step)
    }
    cursorRafRef.current = window.requestAnimationFrame(step)
  }

  function handleSectionPointerMove(event: PointerEvent<HTMLElement>) {
    const section = sectionRef.current
    if (!section) return

    const rect = section.getBoundingClientRect()
    const relX = event.clientX - rect.left
    const relY = event.clientY - rect.top
    const xPct = ((relX / rect.width) * 100).toFixed(1)
    const yPct = ((relY / rect.height) * 100).toFixed(1)

    if (allowsMotion) {
      section.style.setProperty('--spot-x', `${xPct}%`)
      section.style.setProperty('--spot-y', `${yPct}%`)
    }

    if (!cursorReady || event.pointerType !== 'mouse') return

    const targetEl = event.target as HTMLElement | null
    let mode: CursorMode = 'default'
    if (targetEl?.closest('[data-cursor-kind="deck"]')) {
      mode = 'deck'
    } else if (targetEl?.closest('[data-cursor-kind="action"], a, button')) {
      mode = 'action'
    }

    const wasInactive = !targetPosRef.current.active
    targetPosRef.current = { x: relX, y: relY, active: true }
    if (wasInactive) {
      ringPosRef.current = { x: relX, y: relY }
    }

    const dot = dotRef.current
    const ring = ringRef.current
    if (dot) {
      dot.style.transform = `translate3d(${relX.toFixed(1)}px, ${relY.toFixed(1)}px, 0)`
      dot.setAttribute('data-visible', 'true')
      dot.setAttribute('data-mode', mode)
    }
    if (ring) {
      if (wasInactive) {
        ring.style.transform = `translate3d(${relX.toFixed(1)}px, ${relY.toFixed(1)}px, 0)`
      }
      ring.setAttribute('data-visible', 'true')
      ring.setAttribute('data-mode', mode)
    }

    startRingLoop()
  }

  function handleSectionPointerLeave() {
    targetPosRef.current.active = false
    if (cursorRafRef.current !== null) {
      window.cancelAnimationFrame(cursorRafRef.current)
      cursorRafRef.current = null
    }
    const dot = dotRef.current
    const ring = ringRef.current
    if (dot) {
      dot.setAttribute('data-visible', 'false')
      dot.setAttribute('data-mode', 'default')
    }
    if (ring) {
      ring.setAttribute('data-visible', 'false')
      ring.setAttribute('data-mode', 'default')
    }
  }

  function handleDeckPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!allowsMotion) return
    const stage = stageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    const normX = (event.clientX - rect.left) / rect.width - 0.5
    const normY = (event.clientY - rect.top) / rect.height - 0.5
    const sheenX = ((normX + 0.5) * 100).toFixed(1)
    const sheenY = ((normY + 0.5) * 100).toFixed(1)

    if (tiltRafRef.current !== null) {
      window.cancelAnimationFrame(tiltRafRef.current)
    }
    tiltRafRef.current = window.requestAnimationFrame(() => {
      stage.style.setProperty('--tilt-x', `${(normX * 11).toFixed(2)}deg`)
      stage.style.setProperty('--tilt-y', `${(-normY * 9).toFixed(2)}deg`)
      stage.style.setProperty('--sheen-x', `${sheenX}%`)
      stage.style.setProperty('--sheen-y', `${sheenY}%`)
    })
  }

  function handleDeckPointerLeave() {
    setIsInteracting(false)
    setIsDeckHovered(false)
    const stage = stageRef.current
    if (!stage) return
    if (tiltRafRef.current !== null) {
      window.cancelAnimationFrame(tiltRafRef.current)
    }
    stage.style.setProperty('--tilt-x', '0deg')
    stage.style.setProperty('--tilt-y', '0deg')
  }

  const activeProject = projects[activeIndex] ?? projects[0]
  const spreadOnHover = allowsMotion && isDeckHovered

  return (
    <section
      ref={sectionRef}
      aria-labelledby="main-title"
      data-cursor-ready={cursorReady ? 'true' : 'false'}
      onPointerMove={handleSectionPointerMove}
      onPointerLeave={handleSectionPointerLeave}
      className="hero-cursor-zone relative overflow-hidden"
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

      {/* Hero-only Spotlight Lens Cursor */}
      <div
        ref={dotRef}
        aria-hidden="true"
        data-visible="false"
        data-mode="default"
        className="hero-cursor-dot hidden md:block"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        data-visible="false"
        data-mode="default"
        className="hero-cursor-ring hidden md:flex"
      >
        <ArrowRight className="hero-cursor-arrow h-4 w-4" aria-hidden="true" />
      </div>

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

            {/* Paired 2-Column Architectural Action Dock */}
            <div className="hero-beat-3 mt-9 grid max-w-lg grid-cols-1 gap-3.5 sm:grid-cols-2">
              <a
                href="#projetos"
                data-cursor-kind="action"
                className="group flex min-h-[58px] items-center justify-between gap-3 rounded-xl border border-[var(--border-strong)]/20 bg-[var(--bg-surface)]/85 px-4 py-3 no-underline backdrop-blur-sm transition-all duration-200 hover:border-[var(--accent-primary)] motion-safe:hover:-translate-y-0.5"
              >
                <div>
                  <span className="block font-mono-label text-[11px] text-[var(--text-muted)]">
                    04 selecionados
                  </span>
                  <span className="block font-display text-sm font-bold text-[var(--text-primary)]">
                    Ver projetos
                  </span>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface-alt)] text-[var(--text-primary)] transition-colors group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--accent-on-primary)]">
                  <ArrowDown
                    className="h-4 w-4 transition-transform motion-safe:group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>

              <Link
                to="/contact"
                data-cursor-kind="action"
                className="group flex min-h-[58px] items-center justify-between gap-3 rounded-xl border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-4 py-3 text-[var(--accent-on-primary)] no-underline transition-all duration-200 hover:brightness-105 motion-safe:hover:-translate-y-0.5"
              >
                <div>
                  <span className="block font-mono-label text-[11px] opacity-80">
                    Projetos &amp; times
                  </span>
                  <span className="block font-display text-sm font-bold">
                    Entrar em contato
                  </span>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/15">
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </div>
          </div>

          {/* Interactive 3D Stacked Print Deck */}
          <div
            className="hero-beat-4 lg:col-span-5"
            onMouseEnter={() => {
              setIsInteracting(true)
              setIsDeckHovered(true)
            }}
            onMouseLeave={handleDeckPointerLeave}
            onFocusCapture={() => setIsInteracting(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setIsInteracting(false)
              }
            }}
          >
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
                let floatClass = ''
                if (offset === 0) {
                  floatClass = 'hero-float-front'
                  cardStyle = {
                    zIndex: 30,
                    opacity: 1,
                    transform: spreadOnHover
                      ? 'rotateX(var(--tilt-y, 0deg)) rotateY(var(--tilt-x, 0deg)) translate3d(0, -6px, 34px) scale(1.04)'
                      : 'rotateX(var(--tilt-y, 0deg)) rotateY(var(--tilt-x, 0deg)) translate3d(0, 0, 0) rotate(0deg)',
                  }
                } else if (offset === 1) {
                  floatClass = 'hero-float-mid'
                  cardStyle = {
                    zIndex: 20,
                    opacity: spreadOnHover ? 0.96 : 0.92,
                    transform: spreadOnHover
                      ? 'translate3d(38px, -24px, -24px) rotate(7.5deg)'
                      : 'translate3d(12px, -10px, -30px) rotate(2.6deg)',
                  }
                } else if (offset === 2) {
                  floatClass = 'hero-float-back'
                  cardStyle = {
                    zIndex: 10,
                    opacity: spreadOnHover ? 0.86 : 0.72,
                    transform: spreadOnHover
                      ? 'translate3d(-36px, -32px, -48px) rotate(-7deg)'
                      : 'translate3d(-10px, -18px, -60px) rotate(-2.2deg)',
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
                    data-cursor-kind={isFront ? 'deck' : undefined}
                    aria-hidden={!isFront}
                    style={cardStyle}
                    className={`hero-deck-card absolute inset-0 ${
                      isFront ? '' : 'pointer-events-none'
                    }`}
                  >
                    <div
                      className={`${floatClass} relative h-full w-full overflow-hidden rounded-2xl border bg-[var(--bg-surface)] transition-[border-color,box-shadow] duration-300 ${
                        isFront && spreadOnHover
                          ? 'border-[var(--accent-primary)]/60 shadow-[0_28px_60px_rgb(0_0_0/0.32)]'
                          : 'border-[var(--border-strong)]/25 shadow-xl'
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
                      {isFront ? (
                        <div
                          aria-hidden="true"
                          className={`hero-deck-sheen pointer-events-none absolute inset-0 ${
                            spreadOnHover ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      ) : null}
                    </div>
                  </div>
                )
              })}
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
                    data-cursor-kind="action"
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
                  data-cursor-kind="action"
                  onClick={shuffleNext}
                  aria-label="Mostrar próximo projeto na pilha"
                  className="group inline-flex min-h-[44px] items-center gap-1 border-0 bg-transparent p-0 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <span>Próximo</span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  data-cursor-kind="action"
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
