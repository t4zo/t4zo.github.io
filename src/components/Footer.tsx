import { Link } from '@tanstack/react-router'
import { ArrowUp, Github, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="mt-12 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-base font-bold text-[var(--text-primary)]">
            Tácio de Souza Campos{' '}
            <span className="font-mono-label text-xs font-normal text-[var(--accent-primary)]">
              (@t4zo)
            </span>
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Feito do zero com TanStack Start, React, café baiano e zero templates prontos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://github.com/t4zo"
            target="_blank"
            rel="noopener noreferrer"
            className="zine-btn-secondary"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <Link to="/contact" className="zine-btn-secondary">
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Contato</span>
          </Link>

          <a
            href="#main-title"
            aria-label="Voltar ao topo da página"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
