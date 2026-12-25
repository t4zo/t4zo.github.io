import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useState,
} from 'react'
import { useMatches } from '@tanstack/react-router'
import { MESSAGES } from './messages'
import { type Locale, PATHS, matchPage } from './paths'

const STORAGE_KEY = 'locale'

// Runs in <head>: browsers set to English land on the English page, unless the
// visitor already picked a language. Crawlers are left alone so both versions
// get indexed.
const redirects = Object.fromEntries(
  Object.values(PATHS).flatMap(({ pt, en }) => [
    [pt, en],
    [pt.replace(/(.)\/$/, '$1'), en],
  ]),
)
export const LOCALE_INIT_SCRIPT = `(function(){try{var to=${JSON.stringify(redirects)}[location.pathname];if(!to||/bot|crawl|spider|slurp|google/i.test(navigator.userAgent))return;var lang=localStorage.getItem('${STORAGE_KEY}')||navigator.language||'';if(/^en\\b/i.test(lang))location.replace(to+location.search);}catch(e){}})();`

export function storeLocale(locale: Locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // Ignore storage access errors
  }
}

function preferredLocale(): Locale {
  if (/^\/en(\/|$)/.test(window.location.pathname)) return 'en'
  let lang = window.navigator.language
  try {
    lang = window.localStorage.getItem(STORAGE_KEY) ?? lang
  } catch {
    // Ignore storage access errors
  }
  return /^en\b/i.test(lang) ? 'en' : 'pt'
}

export function useCurrentPage() {
  const pathname = useMatches({
    select: (matches) => matches[matches.length - 1]?.pathname ?? '/',
  })
  return matchPage(pathname)
}

/**
 * The URL decides the language. Unknown URLs share one prerendered 404.html in
 * Portuguese, so those switch to the visitor's language after hydration.
 */
export function useRouteLocale(): Locale {
  const current = useCurrentPage()
  const [fallback, setFallback] = useState<Locale>('pt')

  useEffect(() => {
    // A transition waits for the page to finish hydrating.
    startTransition(() => setFallback(preferredLocale()))
  }, [])

  return current?.locale ?? fallback
}

export const LocaleContext = createContext<Locale>('pt')

export function useLocale() {
  return useContext(LocaleContext)
}

export function useMessages() {
  return MESSAGES[useLocale()]
}
