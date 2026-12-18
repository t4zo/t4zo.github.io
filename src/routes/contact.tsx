import { type FormEvent, useRef, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { AlertCircle, ArrowLeft, CheckCircle2, Send } from 'lucide-react'
import { GitHubIcon } from '../components/Icons'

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

const TOPICS = ['Novo projeto', 'Oportunidade', 'Consultoria', 'Outro'] as const
type Topic = (typeof TOPICS)[number]

const CONTACT_INFO = [
  {
    label: 'Como posso somar',
    value:
      'Arquitetura front-end em React, TypeScript e TanStack, performance web e acessibilidade (WCAG 2.2).',
  },
  {
    label: 'Formato',
    value:
      'Atuação remota em produtos do zero, evolução de sistemas ou reforço técnico para times.',
  },
  {
    label: 'Retorno',
    value:
      'Resposta direta por e-mail, geralmente em até 1 a 2 dias úteis.',
  },
] as const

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
  const [topic, setTopic] = useState<Topic>('Novo projeto')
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
          message: `[Assunto: ${topic}] ${message.trim()}`,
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
        text: 'O servidor piscou agora — tente novamente em instantes ou me chame pelo GitHub @t4zo.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-8">
        <Link
          to="/"
          className="editorial-link gap-1.5 text-sm font-medium text-[var(--text-secondary)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left editorial column */}
        <div className="space-y-8 lg:col-span-5">
          <div>
            <h1
              id="main-title"
              tabIndex={-1}
              className="font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl"
            >
              Vamos conversar sobre o seu{' '}
              <span className="font-serif-editorial font-normal italic text-[var(--accent-primary)]">
                próximo passo?
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              Aberto a novos projetos, posições de engenharia e consultorias técnicas. Me conte o contexto e eu respondo direto por e-mail.
            </p>
          </div>

          <dl className="m-0 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {CONTACT_INFO.map((item) => (
              <div key={item.label} className="py-4">
                <dt className="font-mono-label text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                  {item.label}
                </dt>
                <dd className="m-0 mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="zine-card p-5">
            <a
              href="https://github.com/t4zo"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3.5 text-[var(--text-primary)] no-underline"
            >
              <GitHubIcon className="mt-0.5 h-5 w-5 text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]" />
              <div>
                <span className="font-display text-sm font-bold group-hover:text-[var(--accent-primary)]">
                  github.com/t4zo ↗
                </span>
                <p className="m-0 mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Código aberto, experimentos e estudos publicados desde 2016.
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Right form column */}
        <div className="zine-card p-6 sm:p-8 lg:col-span-7">
          <div className="border-b border-[var(--border-subtle)] pb-5">
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
              Envie uma mensagem
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Escolha o assunto e conte rapidamente o que você precisa.
            </p>
          </div>

          <form
            method="post"
            noValidate
            onSubmit={handleSubmit}
            className="mt-6 space-y-5"
          >
            <div>
              <span
                id="topic-label"
                className="block font-display text-sm font-bold text-[var(--text-primary)]"
              >
                Assunto
              </span>
              <div
                role="group"
                aria-labelledby="topic-label"
                className="mt-2.5 flex flex-wrap gap-2"
              >
                {TOPICS.map((item) => {
                  const selected = topic === item
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setTopic(item)}
                      className={`min-h-[44px] rounded-full border px-4 text-xs font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-display text-sm font-bold text-[var(--text-primary)]"
                >
                  Nome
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
                  placeholder="Seu nome"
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
                  E-mail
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
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-display text-sm font-bold text-[var(--text-primary)]"
              >
                Mensagem
              </label>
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
                  errors.message ? 'contact-message-error' : undefined
                }
                placeholder="Oi Tácio, queria conversar sobre..."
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
                <span>{submitting ? 'Enviando...' : 'Enviar mensagem'}</span>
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
