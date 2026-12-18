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

type TrailPoint = {
  x: number
  y: number
  t: number
}

const TRAIL_LIFETIME_MS = 340
const TRAIL_MAX_POINTS = 24

export function HeroSection({
  projects,
  onInspectProject,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isInteracting, setIsInteracting] = useState(false)
  const [isDeckHovered, setIsDeckHovered] = useState(false)
  const [allowsMotion, setAllowsMotion] = useState(false)

  const sectionRef = useRef<HTMLElement>(null)
  const trailCanvasRef = useRef<HTMLCanvasElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  const tiltRafRef = useRef<number | null>(null)
  const trailRafRef = useRef<number | null>(null)
  const trailPointsRef = useRef<TrailPoint[]>([])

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
      if (trailRafRef.current !== null) {
        window.cancelAnimationFrame(trailRafRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!allowsMotion && trailRafRef.current !== null) {
      window.cancelAnimationFrame(trailRafRef.current)
      trailRafRef.current = null
      trailPointsRef.current = []
      const canvas = trailCanvasRef.current
      const ctx = canvas?.getContext('2d')
      if (canvas && ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
      }
    }
  }, [allowsMotion])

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

  function startTrailLoop() {
    if (trailRafRef.current !== null) return

    const renderFrame = (now: number) => {
      const canvas = trailCanvasRef.current
      const section = sectionRef.current
      if (!canvas || !section) {
        trailRafRef.current = null
        return
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const targetWidth = Math.round(section.clientWidth * dpr)
      const targetHeight = Math.round(section.clientHeight * dpr)
      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth
        canvas.height = targetHeight
      }

      const ctx = canvas.getContext('2d')
      if (!ctx) {
        trailRafRef.current = null
        return
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, section.clientWidth, section.clientHeight)

      const activePoints = trailPointsRef.current.filter(
        (pt) => now - pt.t < TRAIL_LIFETIME_MS,
      )
      trailPointsRef.current = activePoints

      if (activePoints.length < 2) {
        trailRafRef.current = null
        return
      }

      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      for (let i = 1; i < activePoints.length; i++) {
        const prev = activePoints[i - 1]
        const curr = activePoints[i]
        const next = activePoints[i + 1]
        const age = now - curr.t
        const life = Math.max(0, 1 - age / TRAIL_LIFETIME_MS)
        const progress = i / (activePoints.length - 1)
        const alpha = Math.pow(life, 1.6) * progress * 0.28

        if (alpha <= 0.005) continue

        const midX = next ? (curr.x + next.x) * 0.5 : curr.x
        const midY = next ? (curr.y + next.y) * 0.5 : curr.y
        const prevMidX = i > 1 ? (prev.x + curr.x) * 0.5 : prev.x
        const prevMidY = i > 1 ? (prev.y + curr.y) * 0.5 : prev.y

        ctx.beginPath()
        ctx.moveTo(prevMidX, prevMidY)
        ctx.quadraticCurveTo(curr.x, curr.y, midX, midY)
        ctx.strokeStyle = `rgba(235, 110, 58, ${alpha.toFixed(3)})`
        ctx.lineWidth = 0.6 + progress * 1.6
        ctx.stroke()
      }

      trailRafRef.current = window.requestAnimationFrame(renderFrame)
    }

    trailRafRef.current = window.requestAnimationFrame(renderFrame)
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

      if (event.pointerType === 'mouse') {
        const now = performance.now()
        const points = trailPointsRef.current
        const last = points[points.length - 1]
        if (!last || Math.hypot(relX - last.x, relY - last.y) >= 3) {
          points.push({ x: relX, y: relY, t: now })
          if (points.length > TRAIL_MAX_POINTS) {
            points.shift()
          }
          startTrailLoop()
        }
      }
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
      stage.style.setProperty('--tilt-x', `${(normX * 7).toFixed(2)}deg`)
      stage.style.setProperty('--tilt-y', `${(-normY * 5.5).toFixed(2)}deg`)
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
      onPointerMove={handleSectionPointerMove}
      className="relative overflow-hidden border-b border-[var(--border-subtle)]"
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

      {/* Discreet pointer trail canvas */}
      <canvas
        ref={trailCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full md:block"
      />

      <div className="relative z-20 mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6 sm:pt-20 sm:pb-16 lg:pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Open Editorial Hero Column */}
          <div className="lg:col-span-7">
            <h1
              id="main-title"
              tabIndex={-1}
              className="hero-beat-1 font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem]"
            >
              Transformo problemas complexos em aplicações que{' '}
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
              Sou Tácio de Souza Campos, engenheiro de software desde 2016. Construo produtos digitais rápidos, acessíveis e fáceis de manter — do primeiro rascunho até a produção.
            </p>

            {/* Clean Asymmetric Editorial Action Row */}
            <div className="hero-beat-3 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                to="/contact"
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-5 py-2.5 font-display text-sm font-bold text-[var(--accent-on-primary)] no-underline transition-all duration-150 hover:brightness-105 active:translate-y-px"
              >
                <span>Entrar em contato</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <a
                href="#projetos"
                className="group inline-flex min-h-[46px] items-center gap-2 px-1 font-display text-sm font-bold text-[var(--text-primary)] no-underline transition-colors hover:text-[var(--accent-primary)]"
              >
                <span className="underline decoration-[var(--border-strong)]/35 decoration-[1.5px] underline-offset-[6px] transition-colors group-hover:decoration-[var(--accent-primary)]">
                  Ver projetos
                </span>
                <ArrowDown
                  className="h-4 w-4 shrink-0 text-[var(--accent-primary)] transition-transform duration-200 motion-safe:group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Interactive 3D Stacked Print Deck */}
          <div
            className="hero-beat-4 pt-6 lg:col-span-5 lg:pt-0"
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
                      ? 'rotateX(var(--tilt-y, 0deg)) rotateY(var(--tilt-x, 0deg)) translate3d(0, -3px, 16px) scale(1.018)'
                      : 'rotateX(var(--tilt-y, 0deg)) rotateY(var(--tilt-x, 0deg)) translate3d(0, 0, 0) rotate(0deg)',
                  }
                } else if (offset === 1) {
                  floatClass = 'hero-float-mid'
                  cardStyle = {
                    zIndex: 20,
                    opacity: spreadOnHover ? 0.96 : 0.92,
                    transform: spreadOnHover
                      ? 'translate3d(20px, -14px, -22px) rotate(4.2deg)'
                      : 'translate3d(10px, -8px, -26px) rotate(2deg)',
                  }
                } else if (offset === 2) {
                  floatClass = 'hero-float-back'
                  cardStyle = {
                    zIndex: 10,
                    opacity: spreadOnHover ? 0.86 : 0.72,
                    transform: spreadOnHover
                      ? 'translate3d(-18px, -19px, -44px) rotate(-3.8deg)'
                      : 'translate3d(-8px, -14px, -50px) rotate(-1.7deg)',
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
                    className={`hero-deck-card absolute inset-0 ${
                      isFront ? 'cursor-pointer' : 'pointer-events-none'
                    }`}
                  >
                    <div
                      className={`${floatClass} relative h-full w-full overflow-hidden rounded-2xl border bg-[var(--bg-surface)] transition-[border-color,box-shadow] duration-300 ${
                        isFront && spreadOnHover
                          ? 'border-[var(--accent-primary)]/60 shadow-[0_20px_44px_rgb(0_0_0/0.24)]'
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
                aria-live={isAutoPlaying ? 'off' : 'polite'}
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
