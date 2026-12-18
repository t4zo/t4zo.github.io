import { type FormEvent, useRef, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Github,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react'

export const Route = createFileRoute('/contact')({
  head: () => ({
    meta: [
      { title: 'Contato | Tácio de Souza Campos (@t4zo)' },
      {
        name: 'description',
        content:
          'Entre em contato com Tácio de Souza Campos para conversar sobre projetos, engenharia front-end ou oportunidades.',
      },
    ],
  }),
  component: ContactPage,
})

type ContactErrors = {
  name?: string
  email?: string
  message?: string
}

const CONTACT_ENDPOINT =
  'https://on3xxithejy362fi3nennx7mz40nbouv.lambda-url.us-east-1.on.aws'

function validateFields(values: {
  name: string
  email: string
  message: string
}): ContactErrors {
  const errors: ContactErrors = {}
  const trimmedName = values.name.trim()
  const trimmedEmail = values.email.trim()
  const trimmedMessage = values.message.trim()

  if (trimmedName.length < 3) {
    errors.name = 'Nome deve conter pelo menos 3 caracteres.'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Informe um endereço de e-mail válido.'
  }

  if (trimmedMessage.length < 5) {
    errors.message = 'Sua mensagem precisa ter pelo menos 5 caracteres.'
  }

  return errors
}

function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<ContactErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState<{
    type: 'success' | 'error'
    text: string
  } | null>(null)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus(null)

    const nextErrors = validateFields({ name, email, message })
    setErrors(nextErrors)

    if (nextErrors.name) {
      nameRef.current?.focus()
      return
    }
    if (nextErrors.email) {
      emailRef.current?.focus()
      return
    }
    if (nextErrors.message) {
      messageRef.current?.focus()
      return
    }

    setSubmitting(true)
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      setName('')
      setEmail('')
      setMessage('')
      setErrors({})
      setStatus({
        type: 'success',
        text: 'Mensagem enviada! Já já ela pousa na minha caixa de entrada.',
      })
    } catch {
      setStatus({
        type: 'error',
        text: 'Hmm, o servidor piscou agora — tente de novo em instantes ou me chame direto pelo GitHub @t4zo.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-8">
        <Link to="/" className="zine-btn-secondary">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar ao portfólio</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left editorial column */}
        <div className="space-y-6 lg:col-span-5">
          <div className="zine-card p-6 sm:p-8">
            <span className="font-mono-label text-xs font-medium uppercase tracking-widest text-[var(--accent-primary)]">
              Caixa de entrada aberta
            </span>
            <h1
              id="main-title"
              tabIndex={-1}
              className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl"
            >
              Bora tirar uma ideia do papel?
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              Seja pra discutir um projeto desafiador, uma oportunidade bacana ou só trocar figurinha sobre front-end, manda mensagem aí ao lado. Sem robô de atendimento — é comigo mesmo.
            </p>

            <div className="mt-6 space-y-3 border-t border-[var(--border-subtle)] pt-6">
              <div className="flex items-center gap-3 text-sm text-[var(--text-primary)]">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[var(--accent-teal)]"
                  aria-hidden="true"
                />
                <span>Juazeiro, Bahia — Brasil · Trabalho remoto</span>
              </div>

              <a
                href="https://github.com/t4zo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-3 text-sm font-semibold text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-primary)]"
              >
                <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>github.com/t4zo</span>
              </a>
            </div>
          </div>

          <div className="zine-card bg-[var(--bg-surface-alt)] p-6">
            <div className="flex items-center gap-2">
              <Sparkles
                className="h-4 w-4 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                O que costuma render papo bom
              </h2>
            </div>
            <ul
              role="list"
              className="m-0 mt-3 space-y-2 p-0 text-sm text-[var(--text-secondary)] list-none"
            >
              <li>• Aplicações web em React / TanStack / TypeScript</li>
              <li>• Auditoria de UX, acessibilidade (WCAG) e Core Web Vitals</li>
              <li>• Produtos com impacto social ou educação</li>
            </ul>
          </div>
        </div>

        {/* Right form column */}
        <div className="zine-card p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            Envie sua mensagem
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Todos os campos abaixo são obrigatórios.
          </p>

          <form
            method="post"
            noValidate
            onSubmit={handleSubmit}
            className="mt-6 space-y-5"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block font-display text-sm font-bold text-[var(--text-primary)]"
              >
                Seu nome
              </label>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="Ex.: Maria Silva"
                className="mt-2 block min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
              />
              {errors.name ? (
                <p
                  id="contact-name-error"
                  className="mt-2 flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-display text-sm font-bold text-[var(--text-primary)]"
              >
                Seu e-mail
              </label>
              <input
                ref={emailRef}
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                placeholder="voce@exemplo.com"
                className="mt-2 block min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
              />
              {errors.email ? (
                <p
                  id="contact-email-error"
                  className="mt-2 flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-display text-sm font-bold text-[var(--text-primary)]"
              >
                Mensagem
              </label>
              <p
                id="contact-message-hint"
                className="mt-1 text-xs text-[var(--text-muted)]"
              >
                Conte um pouco sobre o contexto, prazo ou ideia.
              </p>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value)
                  if (errors.message) {
                    setErrors((prev) => ({ ...prev, message: undefined }))
                  }
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message
                    ? 'contact-message-hint contact-message-error'
                    : 'contact-message-hint'
                }
                placeholder="Oi Tácio! Queria trocar uma ideia sobre..."
                className="mt-2 block w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
              />
              {errors.message ? (
                <p
                  id="contact-message-error"
                  className="mt-2 flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              ) : null}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="zine-btn-primary w-full sm:w-auto disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? 'Enviando mensagem...' : 'Enviar mensagem'}</span>
              </button>
            </div>

            <div role="status" aria-live="polite" className="min-h-[1.5rem]">
              {status ? (
                <div
                  className={`mt-2 flex items-start gap-2.5 rounded-xl border p-4 text-sm font-medium ${
                    status.type === 'success'
                      ? 'border-[var(--accent-teal)] bg-[var(--bg-surface-alt)] text-[var(--text-primary)]'
                      : 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{status.text}</span>
                </div>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}
