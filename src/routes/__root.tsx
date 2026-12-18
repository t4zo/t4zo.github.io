import type { ReactNode } from 'react'
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import appCss from '../styles/app.css?url'

const COLOR_SCHEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('color-scheme');if(s==='light'||s==='dark'){var m=document.querySelector('meta[name="color-scheme"]');if(m)m.setAttribute('content',s);}}catch(e){}})();`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'color-scheme', content: 'light dark' },
      { title: 'Tácio de Souza Campos (@t4zo) — Engenheiro de Software' },
      {
        name: 'description',
        content:
          'Portfólio de Tácio de Souza Campos (@t4zo): engenharia de software full-stack (front-end e back-end com JavaScript, TypeScript e .NET), performance e acessibilidade WCAG.',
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
      { property: 'og:image', content: '/assets/images/trustly.png' },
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

function NotFoundPage() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-start px-4 py-20 sm:px-6">
      <span className="font-mono-label text-xs font-medium uppercase tracking-widest text-[var(--accent-primary)]">
        Erro 404
      </span>
      <h1
        id="main-title"
        tabIndex={-1}
        className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl"
      >
        Essa rota foi tomar um café e não voltou.
      </h1>
      <p className="mt-4 text-base text-[var(--text-secondary)]">
        O endereço que você procurou não existe mais por aqui (ou nunca existiu — acontece nas melhores builds).
      </p>
      <Link to="/" className="zine-btn-primary mt-8">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Voltar para a página inicial</span>
      </Link>
    </main>
  )
}
