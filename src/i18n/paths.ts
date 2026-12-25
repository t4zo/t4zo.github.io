export const SITE_URL = 'https://taciosc.com'

export type Locale = 'pt' | 'en'

export const HTML_LANG: Record<Locale, string> = { pt: 'pt-BR', en: 'en' }

// Trailing slashes match what GitHub Pages serves, so no link costs a redirect.
export const PATHS = {
  home: { pt: '/', en: '/en/' },
  contact: { pt: '/contact/', en: '/en/contact/' },
} as const

export type PageId = keyof typeof PATHS

export const PAGE_IDS = Object.keys(PATHS) as PageId[]
export const LOCALES = Object.keys(HTML_LANG) as Locale[]

export function matchPage(
  pathname: string,
): { page: PageId; locale: Locale } | null {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  for (const page of PAGE_IDS) {
    for (const locale of LOCALES) {
      if (PATHS[page][locale] === path) return { page, locale }
    }
  }
  return null
}

/** hreflang links shared by the page head and the sitemap. */
export function alternatesOf(page: PageId) {
  return [
    ...LOCALES.map((locale) => ({
      hreflang: HTML_LANG[locale],
      href: SITE_URL + PATHS[page][locale],
    })),
    { hreflang: 'x-default', href: SITE_URL + PATHS[page].pt },
  ]
}
