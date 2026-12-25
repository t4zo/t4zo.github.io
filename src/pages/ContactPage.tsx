import { type FormEvent, useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { AlertCircle, ArrowLeft, Send } from 'lucide-react'
import { useLocale, useMessages } from '../i18n/locale'
import { MESSAGES, type Messages } from '../i18n/messages'
import { PATHS } from '../i18n/paths'

type ContactErrors = {
  name?: string
  email?: string
  message?: string
}

type Topic = keyof Messages['contact']['topics']

const CONTACT_ENDPOINT =
  'https://on3xxithejy362fi3nennx7mz40nbouv.lambda-url.us-east-1.on.aws'

// Nobody reads and fills in the form faster than this; bots do.
const MIN_FILL_MS = 3000
const SLOW_AFTER_MS = 8000

function validateFields(
  values: { name: string; email: string; message: string },
  t: Messages['contact'],
): ContactErrors {
  const errors: ContactErrors = {}
  const trimmedName = values.name.trim()
  const trimmedEmail = values.email.trim()
  const trimmedMessage = values.message.trim()

  if (trimmedName.length < 3) {
    errors.name = t.nameError
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = t.emailError
  }

  if (trimmedMessage.length < 5) {
    errors.message = t.messageError
  }

  return errors
}

export function ContactPage() {
  const locale = useLocale()
  const t = useMessages().contact
  const [topic, setTopic] = useState<Topic>('project')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<
    'idle' | 'sending' | 'slow' | 'sent' | 'failed' | 'tooFast' | 'suspicious'
  >('idle')
  const submitting = status === 'sending' || status === 'slow'

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const honeypotRef = useRef<HTMLInputElement>(null)
  const openedAtRef = useRef(0)

  useEffect(() => {
    openedAtRef.current = performance.now()
  }, [])

  function clearForm() {
    setName('')
    setEmail('')
    setMessage('')
    setErrors({})
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return
    setStatus('idle')

    const nextErrors = validateFields({ name, email, message }, t)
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

    // Honeypot: people never see this field, but browser autofill and password
    // managers can still fill it in. So never claim the message was sent: empty
    // the field, keep what was typed and let the person send again.
    if (honeypotRef.current?.value) {
      honeypotRef.current.value = ''
      setStatus('suspicious')
      return
    }
    if (performance.now() - openedAtRef.current < MIN_FILL_MS) {
      setStatus('tooFast')
      return
    }

    setStatus('sending')
    const slowTimer = window.setTimeout(() => setStatus('slow'), SLOW_AFTER_MS)
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          // Always in Portuguese: this line is for my own inbox.
          message: `[Assunto: ${MESSAGES.pt.contact.topics[topic]}] ${message.trim()}`,
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      clearForm()
      setStatus('sent')
    } catch {
      setStatus('failed')
    } finally {
      window.clearTimeout(slowTimer)
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-3 pb-5 sm:px-6 sm:pt-4 lg:pb-4">
      <div className="flex items-center">
        <Link
          to={PATHS.home[locale]}
          className="group inline-flex min-h-[38px] items-center gap-2 text-sm font-medium text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--accent-primary)]"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:-translate-x-1"
            aria-hidden="true"
          />
          <span className="underline decoration-[var(--border-strong)]/35 decoration-[1.5px] underline-offset-[5px] transition-colors group-hover:decoration-[var(--accent-primary)]">
            {t.back}
          </span>
        </Link>
      </div>

      <div className="flex flex-1 items-center py-2">
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left editorial column */}
          <div className="flex flex-col items-start lg:col-span-5">
            <div>
              <h1
                id="main-title"
                tabIndex={-1}
                className="font-display text-3xl leading-[1.08] font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem]"
              >
                {t.title}{' '}
                <span className="font-serif-editorial font-normal italic text-[var(--accent-primary)]">
                  {t.titleAccent}
                </span>
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {t.intro}
              </p>
            </div>

            <dl className="m-0 mt-6 space-y-3.5 border-l-2 border-[var(--border-subtle)] pl-4">
              {t.info.map((item, index) => (
                <div key={item.label}>
                  <dt className="flex items-baseline gap-2">
                    <span className="font-mono-label text-[11px] text-[var(--accent-primary)]">
                      {String(index + 1).padStart(2, '0')}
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

        {/* Right form column */}
        <div className="zine-card relative overflow-hidden p-5 sm:px-6 sm:py-5 lg:col-span-7">
          {submitting ? <div aria-hidden="true" className="send-progress" /> : null}
          <div className="border-b border-[var(--border-subtle)] pb-3.5">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              {t.formTitle}
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)] sm:text-sm">
              {t.formIntro}
            </p>
          </div>

          <form
            method="post"
            noValidate
            onSubmit={handleSubmit}
            aria-busy={submitting}
            className="mt-3.5 space-y-3.5"
          >
            <div aria-hidden="true" className="visually-hidden">
              {/* The name must not look like a profile field (website, company,
                  phone...), or autofill treats it as one. */}
              <input
                ref={honeypotRef}
                type="text"
                name="topic_notes"
                tabIndex={-1}
                autoComplete="off"
                data-1p-ignore
                data-bwignore
                data-lpignore="true"
                data-form-type="other"
              />
            </div>

            <div>
              <span
                id="topic-label"
                className="block font-display text-sm font-bold text-[var(--text-primary)]"
              >
                {t.topic}
              </span>
              <div
                role="group"
                aria-labelledby="topic-label"
                className="mt-1.5 grid grid-cols-2 gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1 sm:grid-cols-4"
              >
                {(Object.keys(t.topics) as Topic[]).map((item) => {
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
                      <span>{t.topics[item]}</span>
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
                  {t.name}
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  readOnly={submitting}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder={t.namePlaceholder}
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
                  {t.email}
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  readOnly={submitting}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder={t.emailPlaceholder}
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
                {t.message}
              </label>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={3}
                required
                maxLength={5000}
                readOnly={submitting}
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
                placeholder={t.messagePlaceholder}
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

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div role="status" aria-live="polite" className="min-w-0 flex-1">
                {status === 'sent' ? (
                  <p className="m-0 flex items-center gap-2 text-xs font-medium text-[var(--accent-teal)]">
                    <SentCheck />
                    <span>{t.sent}</span>
                  </p>
                ) : null}
                {submitting ? (
                  <p className="m-0 text-xs font-medium text-[var(--text-secondary)]">
                    {status === 'slow' ? t.sendingSlow : t.sendingStatus}
                  </p>
                ) : null}
                {status === 'failed' ||
                status === 'tooFast' ||
                status === 'suspicious' ? (
                  <p className="m-0 flex items-center gap-2 text-xs font-medium text-[var(--accent-primary)]">
                    <AlertCircle
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{t[status]}</span>
                  </p>
                ) : null}
              </div>

              {/* aria-disabled, not disabled: keyboard focus stays on it. */}
              <button
                type="submit"
                aria-disabled={submitting}
                className="group ml-auto inline-flex min-h-[44px] w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-5 py-2.5 font-display text-sm font-bold text-[var(--accent-on-primary)] transition-all duration-150 hover:brightness-105 active:translate-y-px aria-disabled:pointer-events-none sm:w-auto cursor-pointer"
              >
                <span>{submitting ? t.sending : t.send}</span>
                <Send
                  className={`h-4 w-4 shrink-0 ${
                    submitting
                      ? 'send-plane'
                      : 'transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5'
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </form>
        </div>
      </div>
      </div>
    </main>
  )
}

function SentCheck() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <circle cx="12" cy="12" r="10" pathLength={1} className="sent-stroke" />
      <path
        d="m8 12.5 2.7 2.7L16 9.5"
        pathLength={1}
        className="sent-stroke sent-stroke-check"
      />
    </svg>
  )
}
