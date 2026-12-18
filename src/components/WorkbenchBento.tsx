import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import {
  ArrowDownRight,
  Coffee,
  Code2,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react'

type TldrMode = 'recruiter' | 'dev'

const COFFEE_STATUSES = [
  'Café coado #2 · Zero erros de TypeScript hoje (por enquanto).',
  'Compilando ideias em Juazeiro-BA · Build verde e sem pressa.',
  'Testando navegação por teclado no Tab · WCAG 2.2 em dia.',
  'Refatorando CSS antigo e celebrando cada div que virou HTML semântico.',
  'Pausa estratégica pro café · Próximo deploy vai liso.',
] as const

const TOOLBOX = [
  'React & TanStack Start',
  'TypeScript Estrito',
  'Acessibilidade (WCAG 2.2)',
  'Design Systems & CSS Moderno',
  'Node.js & Web APIs',
  'Performance & Core Web Vitals',
] as const

export function WorkbenchBento() {
  const [tldrMode, setTldrMode] = useState<TldrMode>('recruiter')
  const [coffeeIndex, setCoffeeIndex] = useState(0)
  const [bahiaTime, setBahiaTime] = useState<string>('--:--')

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Bahia',
      hour: '2-digit',
      minute: '2-digit',
    })
    const updateClock = () => setBahiaTime(formatter.format(new Date()))
    updateClock()
    const interval = window.setInterval(updateClock, 30_000)
    return () => window.clearInterval(interval)
  }, [])

  function cycleCoffeeStatus() {
    setCoffeeIndex((prev) => (prev + 1) % COFFEE_STATUSES.length)
  }

  return (
    <section
      aria-labelledby="main-title"
      className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Main Editorial Hero Card */}
        <div className="zine-card flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
          <div>
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3.5 py-1.5">
              <span
                className="h-2 w-2 rounded-full bg-[var(--accent-teal)]"
                aria-hidden="true"
              />
              <span className="font-mono-label text-xs font-medium tracking-wide text-[var(--text-secondary)]">
                ENGENHEIRO DE SOFTWARE · JUAZEIRO, BA
              </span>
            </div>

            <h1
              id="main-title"
              tabIndex={-1}
              className="font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.35rem]"
            >
              Faço software sério —{' '}
              <span className="font-serif-editorial font-normal italic text-[var(--accent-primary)]">
                mas prometo não usar gravata na daily.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Oi, eu sou o <strong className="font-semibold text-[var(--text-primary)]">Tácio de Souza Campos</strong>{' '}
              (<span className="font-mono-label text-sm">@t4zo</span>). Desde 2016 transformo problemas cabeludos em produtos digitais rápidos, acessíveis e fáceis de usar — de pagamentos internacionais na Europa e EUA a tecnologia assistiva para crianças.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projetos" className="zine-btn-primary">
              <span>Ver projetos reais</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link to="/contact" className="zine-btn-secondary">
              <span>Mandar um oi</span>
            </Link>

            <a
              href="https://github.com/t4zo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-3 text-sm font-semibold text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-primary)]"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>GitHub (@t4zo)</span>
            </a>
          </div>
        </div>

        {/* Interactive Right Bento Column */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {/* Card A: Adaptive TL;DR Switch */}
          <div className="zine-card flex flex-col justify-between p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <Sparkles
                  className="h-4 w-4 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <h2 className="font-display text-sm font-bold tracking-wide uppercase text-[var(--text-secondary)]">
                  TL;DR Adaptável
                </h2>
              </div>

              <div
                role="group"
                aria-label="Escolher versão do resumo"
                className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-1"
              >
                <button
                  type="button"
                  aria-pressed={tldrMode === 'recruiter'}
                  onClick={() => setTldrMode('recruiter')}
                  className={`min-h-[36px] rounded-full px-3 font-mono-label text-xs font-medium transition-colors cursor-pointer ${
                    tldrMode === 'recruiter'
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Recrutador (30s)
                </button>
                <button
                  type="button"
                  aria-pressed={tldrMode === 'dev'}
                  onClick={() => setTldrMode('dev')}
                  className={`min-h-[36px] rounded-full px-3 font-mono-label text-xs font-medium transition-colors cursor-pointer ${
                    tldrMode === 'dev'
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Dev (sem filtro)
                </button>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-4">
              {tldrMode === 'recruiter' ? (
                <p className="m-0 text-sm leading-relaxed text-[var(--text-primary)]">
                  Experiência sólida em produtos web e mobile de alta escala (
                  <strong>Trustly</strong>, <strong>Artmed 360</strong>,{' '}
                  <strong>SACA</strong>, <strong>SAED</strong>). Foco em entrega consistente, código limpo, acessibilidade WCAG e colaboração direta com produto e design.
                </p>
              ) : (
                <p className="m-0 text-sm leading-relaxed text-[var(--text-primary)]">
                  Chato com semântica HTML, fã de tipagem que evita susto em produção, zero paciência pra div clicável e sempre tentando deixar o bundle leve. Se o layout quebrar no zoom 200%, eu fico encucado até arrumar.
                </p>
              )}
            </div>
          </div>

          {/* Card B: Workbench Telemetry */}
          <div className="zine-card flex flex-col justify-between p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                <MapPin
                  className="h-4 w-4 text-[var(--accent-teal)]"
                  aria-hidden="true"
                />
                <span className="font-mono-label text-xs">
                  09°24&apos;S 40°30&apos;W · {bahiaTime} BRT
                </span>
              </div>

              <button
                type="button"
                onClick={cycleCoffeeStatus}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] cursor-pointer"
              >
                <Coffee
                  className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>Status do café</span>
              </button>
            </div>

            <p
              aria-live="polite"
              className="mt-4 flex items-start gap-2.5 text-sm font-medium text-[var(--text-secondary)]"
            >
              <Terminal
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>{COFFEE_STATUSES[coffeeIndex]}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Card C: Toolbox strip */}
      <div className="zine-card mt-6 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono-label text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
          Caixa de ferramentas
        </span>
        <ul
          role="list"
          className="m-0 flex flex-wrap gap-2 p-0 list-none"
        >
          {TOOLBOX.map((item) => (
            <li
              key={item}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 py-1 font-mono-label text-xs text-[var(--text-primary)]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
