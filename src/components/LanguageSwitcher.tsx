import { Link } from '@tanstack/react-router'
import {
  storeLocale,
  useCurrentPage,
  useLocale,
  useMessages,
} from '../i18n/locale'
import { HTML_LANG, PATHS } from '../i18n/paths'

const OPTIONS = [
  { locale: 'pt', name: 'Português' },
  { locale: 'en', name: 'English' },
] as const

export function LanguageSwitcher() {
  const current = useLocale()
  const page = useCurrentPage()?.page ?? 'home'

  return (
    <div
      role="group"
      aria-label={useMessages().header.language}
      className="flex items-center font-mono-label text-xs"
    >
      {OPTIONS.map(({ locale, name }) => (
        <Link
          key={locale}
          to={PATHS[page][locale]}
          activeOptions={{ exact: true, includeSearch: false }}
          resetScroll={false}
          onClick={() => storeLocale(locale)}
          lang={HTML_LANG[locale]}
          hrefLang={HTML_LANG[locale]}
          aria-label={`${locale.toUpperCase()} — ${name}`}
          aria-current={locale === current ? 'true' : undefined}
          className={`inline-flex h-11 min-w-7 items-center justify-center uppercase no-underline transition-colors ${
            locale === current
              ? 'font-medium text-[var(--text-primary)]'
              : 'text-[var(--text-muted)] hover:text-[var(--accent-primary)]'
          }`}
        >
          {locale}
        </Link>
      ))}
    </div>
  )
}
