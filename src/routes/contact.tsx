import { type FormEvent, useRef, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { AlertCircle, ArrowLeft, CheckCircle2, Send } from 'lucide-react'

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

const TOPICS = ['Novo projeto', 'Consultoria', 'Oportunidade', 'Outro'] as const
type Topic = (typeof TOPICS)[number]

const CONTACT_INFO = [
  {
    index: '01',
    label: 'Como posso somar',
    value:
      'Arquitetura front-end em React, TypeScript e TanStack, performance web e acessibilidade (WCAG 2.2).',
  },
  {
    index: '02',
    label: 'Formato',
    value:
      'Atuação remota em produtos do zero, evolução de sistemas ou reforço técnico para times.',
  },
  {
    index: '03',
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
        text: 'O servidor piscou agora — tente novamente em instantes.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-5 sm:px-6 lg:py-4">
      <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left editorial column */}
        <div className="flex flex-col items-start justify-between py-1 lg:col-span-5">
          <div>
            <div>
              <h1
                id="main-title"
                tabIndex={-1}
                className="font-display text-3xl leading-[1.08] font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem]"
              >
                Vamos conversar sobre o seu{' '}
                <span className="font-serif-editorial font-normal italic text-[var(--accent-primary)]">
                  próximo passo?
                </span>
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Aberto a novos projetos, posições de engenharia e consultorias técnicas. Me conte o contexto e eu respondo direto por e-mail.
              </p>
            </div>

            <dl className="m-0 mt-6 space-y-3.5 border-l-2 border-[var(--border-subtle)] pl-4">
              {CONTACT_INFO.map((item) => (
                <div key={item.label}>
                  <dt className="flex items-baseline gap-2">
                    <span className="font-mono-label text-[11px] text-[var(--accent-primary)]">
                      {item.index}
                    </span>
                    <span className="font-display text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                      {item.label}
                    </span>
                  </dt>
                  <dd className="m-0 mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <Link
            to="/"
            className="group mt-6 inline-flex min-h-[42px] items-center gap-2.5 self-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-4 text-xs font-semibold text-[var(--text-secondary)] no-underline transition-all duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 motion-safe:group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Voltar ao início</span>
          </Link>
        </div>

        {/* Right form column */}
        <div className="zine-card p-5 sm:p-6 lg:col-span-7">
          <div className="border-b border-[var(--border-subtle)] pb-3.5">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Envie uma mensagem
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)] sm:text-sm">
              Escolha o assunto e conte rapidamente o que você precisa.
            </p>
          </div>

          <form
            method="post"
            noValidate
            onSubmit={handleSubmit}
            className="mt-4 space-y-4"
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
                className="mt-1.5 grid grid-cols-2 gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1 sm:grid-cols-4"
              >
                {TOPICS.map((item) => {
                  const selected = topic === item
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setTopic(item)}
                      className={`inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-all cursor-pointer ${
                        selected
                          ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm ring-1 ring-[var(--border-strong)]/20'
                          : 'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {selected ? (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
                        />
                      ) : null}
                      <span>{item}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                  className="mt-1.5 block min-h-[42px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
                />
                {errors.name ? (
                  <p
                    id="contact-name-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--accent-primary)]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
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
                  className="mt-1.5 block min-h-[42px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
                />
                {errors.email ? (
                  <p
                    id="contact-email-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--accent-primary)]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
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
                rows={3}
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
                className="mt-1.5 block w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
              />
              {errors.message ? (
                <p
                  id="contact-message-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--accent-primary)]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)]/70 pt-3.5">
              <div role="status" aria-live="polite" className="min-w-0 flex-1">
                {status ? (
                  <p
                    className={`m-0 flex items-center gap-2 text-xs font-medium ${
                      status.type === 'success'
                        ? 'text-[var(--accent-teal)]'
                        : 'text-[var(--accent-primary)]'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{status.text}</span>
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="group ml-auto inline-flex min-h-[46px] w-full items-center justify-between gap-3.5 rounded-xl border border-[var(--accent-primary)] bg-[var(--accent-primary)] py-2 pr-2.5 pl-4 font-display text-sm font-bold text-[var(--accent-on-primary)] shadow-[0_8px_20px_-6px_color-mix(in_srgb,var(--accent-primary)_50%,transparent)] transition-all duration-200 hover:brightness-105 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 sm:w-auto sm:justify-center cursor-pointer"
              >
                <span>{submitting ? 'Enviando...' : 'Enviar mensagem'}</span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-black/15 transition-colors group-hover:bg-black/22">
                  <Send
                    className="h-3.5 w-3.5 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}
