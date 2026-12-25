import { useEffect, useRef } from 'react'
import { Link } from '@tanstack/react-router'
import { useLocale, useMessages } from '../i18n/locale'
import { PATHS } from '../i18n/paths'
import { BrandLogo } from './BrandLogo'
import { LanguageSwitcher } from './LanguageSwitcher'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const locale = useLocale()
  const t = useMessages()
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let rafId: number | null = null

    const updateProgress = () => {
      rafId = null
      const el = progressRef.current
      if (!el) return
      const doc = document.documentElement
      const maxScroll = doc.scrollHeight - window.innerHeight
      const ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
      el.style.transform = `scaleX(${ratio.toFixed(4)})`
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
      <a href="#main-title" className="skip-link visually-hidden">
        {t.header.skipToContent}
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6">
        <Link
          to={PATHS.home[locale]}
          aria-label={t.header.home}
          className="group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[var(--text-primary)] no-underline transition-colors hover:bg-[var(--bg-surface-alt)]/70"
        >
          <BrandLogo />
        </Link>

        <div className="flex h-11 items-center gap-3 sm:gap-6">
          <nav aria-label={t.header.nav} className="flex h-11 items-center">
            <ul
              role="list"
              className="m-0 flex h-11 items-center gap-3 p-0 list-none sm:gap-7"
            >
              <li className="flex h-11 items-center">
                <a
                  href={`${PATHS.home[locale]}#${t.projects.anchor}`}
                  className="nav-link"
                >
                  {t.header.projects}
                </a>
              </li>
              <li className="hidden h-11 items-center sm:flex">
                <a
                  href={`${PATHS.home[locale]}#${t.about.anchor}`}
                  className="nav-link"
                >
                  {t.header.about}
                </a>
              </li>
              <li className="flex h-11 items-center">
                <Link
                  to={PATHS.contact[locale]}
                  className="nav-link"
                  activeProps={{ 'aria-current': 'page' }}
                >
                  {t.header.contact}
                </Link>
              </li>
            </ul>
          </nav>

          <span
            className="hidden h-4 w-px bg-[var(--border-subtle)] sm:block"
            aria-hidden="true"
          />

          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Thematic scroll progress hairline */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-0 -bottom-px left-0 h-[2px] origin-left bg-[var(--accent-primary)]"
        style={{ transform: 'scaleX(0)' }}
      />
    </header>
  )
}
