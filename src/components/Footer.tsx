import { Link } from '@tanstack/react-router'

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="m-0 text-sm text-[var(--text-muted)]">
          © 2026 Tácio de Souza Campos · Juazeiro, BA
        </p>

        <ul
          role="list"
          className="m-0 flex flex-wrap items-center gap-5 p-0 list-none"
        >
          <li>
            <a
              href="/#projetos"
              className="inline-flex min-h-[44px] items-center text-sm text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--text-primary)]"
            >
              Projetos
            </a>
          </li>
          <li>
            <a
              href="/#sobre"
              className="inline-flex min-h-[44px] items-center text-sm text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--text-primary)]"
            >
              Sobre
            </a>
          </li>
          <li>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center text-sm text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--text-primary)]"
            >
              Contato
            </Link>
          </li>
          <li>
            <a
              href="https://github.com/t4zo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-sm text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--accent-primary)]"
            >
              GitHub ↗
            </a>
          </li>
          <li>
            <a
              href="#main-title"
              aria-label="Voltar ao topo da página"
              className="inline-flex min-h-[44px] items-center text-sm text-[var(--text-muted)] no-underline transition-colors hover:text-[var(--text-primary)]"
            >
              Topo ↑
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
