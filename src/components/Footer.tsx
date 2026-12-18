import { useEffect, useState } from 'react'
import { GitHubIcon, LinkedInIcon } from './Icons'

export function Footer() {
  const [year, setYear] = useState(() => new Date().getFullYear())

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
            Tácio de Souza Campos
          </span>
          <span
            aria-hidden="true"
            className="text-xs text-[var(--border-strong)]/40"
          >
            /
          </span>
          <span
            suppressHydrationWarning
            className="font-mono-label text-xs text-[var(--text-muted)]"
          >
            {year} ©
          </span>
        </div>

        <ul
          role="list"
          className="m-0 flex items-center gap-1 p-0 list-none"
        >
          <li>
            <a
              href="https://github.com/t4zo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-alt)] hover:text-[var(--accent-primary)]"
            >
              <GitHubIcon className="h-[18px] w-[18px]" />
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/taciodesouzacampos/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-alt)] hover:text-[var(--accent-primary)]"
            >
              <LinkedInIcon className="h-[18px] w-[18px]" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
