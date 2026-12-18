import { createFileRoute } from '@tanstack/react-router'
import { NotFoundPage } from '../components/NotFoundPage'

// Catch-all for unknown paths. Prerendered to /404.html (see vite.config.ts)
// so static hosts serve it, and the client matches this same route for any
// unknown URL, keeping hydration consistent.
export const Route = createFileRoute('/$')({
  head: () => ({
    meta: [
      { title: 'Página não encontrada | Tácio de Souza Campos (@t4zo)' },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  component: NotFoundPage,
})
