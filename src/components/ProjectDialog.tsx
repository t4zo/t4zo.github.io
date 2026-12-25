import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import type { Project } from '../data/projects'
import { useMessages } from '../i18n/locale'
import { Technologies } from './Technologies'

type ProjectDialogProps = {
  project: Project | null
  onClose: () => void
}

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const t = useMessages().projects
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeTimerRef = useRef<number | null>(null)
  const isClosingRef = useRef(false)
  const [renderedProject, setRenderedProject] = useState<Project | null>(project)
  const headingId = useId()

  useIsomorphicLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project) {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current)
        closeTimerRef.current = null
      }
      isClosingRef.current = false
      dialog.removeAttribute('data-closing')
      setRenderedProject(project)
      if (!dialog.open) {
        dialog.showModal()
      }
    }
  }, [project])

  const requestClose = useCallback(() => {
    const dialog = dialogRef.current
    if (!dialog || !dialog.open || isClosingRef.current) return

    isClosingRef.current = true
    dialog.setAttribute('data-closing', '')

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reducedMotion) {
      dialog.removeAttribute('data-closing')
      dialog.close()
      return
    }

    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null
      dialog.removeAttribute('data-closing')
      if (dialog.open) {
        dialog.close()
      }
    }, 180)
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current)
        closeTimerRef.current = null
      }
      isClosingRef.current = false
      dialog.returnValue = ''
      dialog.removeAttribute('data-closing')
      setRenderedProject(null)
      onClose()
    }

    const handleCancel = (event: Event) => {
      event.preventDefault()
      requestClose()
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
    }

    let pressedOutside = false
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e)
    }
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        requestClose()
      }
      pressedOutside = false
    }

    dialog.addEventListener('close', handleClose)
    dialog.addEventListener('cancel', handleCancel)
    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)

    return () => {
      dialog.removeEventListener('close', handleClose)
      dialog.removeEventListener('cancel', handleCancel)
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current)
      }
    }
  }, [onClose, requestClose])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={headingId}
      className="project-dialog"
    >
      {renderedProject ? (
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-3.5">
            <span className="font-mono-label text-xs text-[var(--text-muted)]">
              {renderedProject.indexLabel} · {renderedProject.context}
            </span>

            <button
              type="button"
              autoFocus
              onClick={requestClose}
              aria-label={t.closeOf(renderedProject.title)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid max-h-[calc(90dvh-4.75rem)] grid-cols-1 gap-6 overflow-y-auto p-6 md:grid-cols-12 md:items-start">
            {/* Left column: screenshot & stack */}
            <div className="md:col-span-6">
              <div className="aspect-[16/10] overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
                <img
                  src={renderedProject.image}
                  alt={renderedProject.alt}
                  width={renderedProject.width}
                  height={renderedProject.height}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <Technologies
                items={renderedProject.technologies}
                className="mt-4 text-xs"
              />
            </div>

            {/* Right column: title, description, highlights & actions */}
            <div className="flex flex-col md:col-span-6">
              <h1
                id={headingId}
                className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl"
              >
                {renderedProject.title}
              </h1>

              <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                {renderedProject.summary}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {renderedProject.details}
              </p>

              <ul role="list" className="m-0 mt-4 space-y-2 p-0 list-none">
                {renderedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="font-mono-label text-[var(--accent-primary)]"
                    >
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-subtle)] pt-4">
                <button
                  type="button"
                  onClick={requestClose}
                  className="zine-btn-secondary"
                >
                  {t.close}
                </button>

                {renderedProject.link ? (
                  <a
                    href={renderedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="zine-btn-primary"
                  >
                    <span>{t.visitProject}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
