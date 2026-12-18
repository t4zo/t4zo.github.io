import type { ReactNode } from 'react'
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { NotFoundPage } from '../components/NotFoundPage'
import appCss from '../styles/app.css?url'

const COLOR_SCHEME_INIT_SCRIPT = `(function(){try{if(localStorage.getItem('color-scheme')==='dark'){var d=document.documentElement;d.setAttribute('data-theme','dark');d.style.colorScheme='dark';}}catch(e){}})();`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'color-scheme', content: 'light' },
      { title: 'Tácio de Souza Campos (@t4zo) — Engenheiro de Software' },
      {
        name: 'description',
        content:
          'Portfólio de Tácio de Souza Campos (@t4zo): engenharia de software full-stack — front-end em React/TypeScript e back-end em JavaScript/Node.js e .NET.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'pt_BR' },
      {
        property: 'og:title',
        content: 'Tácio de Souza Campos (@t4zo) — Engenheiro de Software',
      },
      {
        property: 'og:description',
        content:
          'Projetos reais de fintech, tecnologia assistiva, healthtech e educação construídos por Tácio Campos.',
      },
      { property: 'og:image', content: 'https://t4zo.github.io/assets/images/trustly.png' },
    ],
    links: [
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=4' },
      { rel: 'alternate icon', href: '/favicon.ico?v=4' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
      },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
  notFoundComponent: NotFoundPage,
})

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_INIT_SCRIPT }}
        />
      </head>
      <body>
        <div className="paper-grain" aria-hidden="true" />
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <div className="flex flex-1 flex-col">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}
