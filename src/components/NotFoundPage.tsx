import { Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'

export function NotFoundPage() {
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
