import { MESSAGES } from './messages'
import {
  HTML_LANG,
  type Locale,
  PATHS,
  type PageId,
  SITE_URL,
  alternatesOf,
} from './paths'

const ogLocale = (locale: Locale) =>
  locale === 'pt' ? HTML_LANG.pt.replace('-', '_') : 'en_US'

export function pageHead(page: PageId, locale: Locale) {
  const { title, description, shareDescription } = MESSAGES[locale].meta[page]
  const url = SITE_URL + PATHS[page][locale]

  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: shareDescription },
      { property: 'og:url', content: url },
      { property: 'og:locale', content: ogLocale(locale) },
      {
        property: 'og:locale:alternate',
        content: ogLocale(locale === 'pt' ? 'en' : 'pt'),
      },
    ],
    links: [
      { rel: 'canonical', href: url },
      ...alternatesOf(page).map(({ hreflang, href }) => ({
        rel: 'alternate',
        hrefLang: hreflang,
        href,
      })),
    ],
  }
}
