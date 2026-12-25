import { Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { useLocale, useMessages } from '../i18n/locale'
import { PATHS } from '../i18n/paths'

export function NotFoundPage() {
  const locale = useLocale()
  const t = useMessages().notFound

  return (
    <main className="mx-auto flex max-w-3xl flex-col items-start px-4 py-20 sm:px-6">
      <span className="font-mono-label text-xs font-medium uppercase tracking-widest text-[var(--accent-primary)]">
        {t.code}
      </span>
      <h1
        id="main-title"
        tabIndex={-1}
        className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl"
      >
        {t.title}
      </h1>
      <p className="mt-4 text-base text-[var(--text-secondary)]">
        {t.text}
      </p>
      <Link to={PATHS.home[locale]} className="zine-btn-primary mt-8">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{t.back}</span>
      </Link>
    </main>
  )
}
