import { Link } from '@tanstack/react-router'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
      <a href="#main-title" className="skip-link visually-hidden">
        Pular para o conteúdo principal
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex min-h-[44px] shrink-0 items-baseline gap-1.5 text-[var(--text-primary)] no-underline"
        >
          <span className="whitespace-nowrap font-display text-base font-bold tracking-tight sm:text-lg">
            Tácio Campos
          </span>
          <span className="hidden font-mono-label text-xs text-[var(--accent-primary)] sm:inline">
            /t4zo
          </span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-6">
          <nav aria-label="Principal">
            <ul
              role="list"
              className="m-0 flex items-center gap-3.5 p-0 list-none sm:gap-7"
            >
              <li>
                <a href="/#projetos" className="nav-link">
                  Projetos
                </a>
              </li>
              <li className="hidden sm:block">
                <a href="/#sobre" className="nav-link">
                  Sobre
                </a>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="nav-link"
                  activeProps={{ 'aria-current': 'page' }}
                >
                  Contato
                </Link>
              </li>
            </ul>
          </nav>

          <span
            className="h-4 w-px bg-[var(--border-subtle)]"
            aria-hidden="true"
          />

          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
