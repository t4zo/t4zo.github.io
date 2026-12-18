import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
      <a href="#main-title" className="skip-link visually-hidden">
        Pular para o conteúdo principal
      </a>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full pr-2 text-[var(--text-primary)] no-underline"
        >
          <span className="inline-flex h-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--accent-primary)] px-3 font-mono-label text-xs font-medium tracking-tight text-[var(--accent-on-primary)] transition-transform group-hover:-rotate-3">
            t4zo
          </span>
          <span className="font-display text-base font-bold tracking-tight sm:text-lg">
            Tácio Campos
          </span>
        </Link>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <nav aria-label="Principal">
            <ul role="list" className="m-0 flex flex-wrap items-center gap-1 p-0 list-none">
              <li>
                <a
                  href="/#projetos"
                  className="inline-flex min-h-[44px] items-center rounded-full px-3 text-sm font-medium text-[var(--text-secondary)] no-underline transition-colors hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]"
                >
                  Projetos
                </a>
              </li>
              <li>
                <a
                  href="/#sobre"
                  className="hidden sm:inline-flex min-h-[44px] items-center rounded-full px-3 text-sm font-medium text-[var(--text-secondary)] no-underline transition-colors hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]"
                >
                  Bastidores
                </a>
              </li>
              <li>
                <a
                  href="/#laboratorio"
                  className="inline-flex min-h-[44px] items-center rounded-full px-3 text-sm font-medium text-[var(--text-secondary)] no-underline transition-colors hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]"
                >
                  Laboratório
                </a>
              </li>
              <li>
                <Link
                  to="/contact"
                  activeProps={{
                    'aria-current': 'page',
                    className:
                      'inline-flex min-h-[44px] items-center gap-1 rounded-full bg-[var(--accent-soft)] px-3.5 text-sm font-bold text-[var(--accent-primary)] no-underline',
                  }}
                  inactiveProps={{
                    className:
                      'inline-flex min-h-[44px] items-center gap-1 rounded-full px-3.5 text-sm font-semibold text-[var(--text-primary)] no-underline transition-colors hover:bg-[var(--bg-surface-alt)]',
                  }}
                >
                  <span>Contato</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>

          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
