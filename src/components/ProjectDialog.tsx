import { useEffect, useId, useRef } from 'react'
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react'
import type { Project } from '../data/projects'

type ProjectDialogProps = {
  project: Project | null
  onClose: () => void
}

let cachedSupportsDisplayTransition: boolean | undefined

function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) {
    return cachedSupportsDisplayTransition
  }
  if (
    typeof window === 'undefined' ||
    !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
    !document.body
  ) {
    return false
  }
  const probe = document.createElement('div')
  probe.style.cssText =
    'transition: display 1s allow-discrete !important; display: block;'
  document.body.appendChild(probe)
  getComputedStyle(probe).display
  probe.style.display = 'none'
  cachedSupportsDisplayTransition = getComputedStyle(probe).display === 'block'
  probe.remove()
  return cachedSupportsDisplayTransition
}

function supportsTopLayerExit(): boolean {
  if (typeof window === 'undefined') return false
  return Boolean(
    window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay(),
  )
}

async function closeTopLayer(dialog: HTMLDialogElement) {
  if (!dialog.open) return
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '')
    const animations = dialog.getAnimations({ subtree: true })
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 1000)),
      ])
    }
    if (!dialog.hasAttribute('data-closing')) return
    dialog.removeAttribute('data-closing')
  }
  dialog.close()
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const headingId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project && !dialog.open) {
      dialog.removeAttribute('data-closing')
      dialog.showModal()
    } else if (!project && dialog.open) {
      void closeTopLayer(dialog)
    }
  }, [project])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      dialog.removeAttribute('data-closing')
      onClose()
    }

    const handleCancel = (event: Event) => {
      event.preventDefault()
      void closeTopLayer(dialog)
    }

    dialog.addEventListener('close', handleClose)
    dialog.addEventListener('cancel', handleCancel)

    let removeLightDismissFallback: (() => void) | undefined

    if (!('closedBy' in HTMLDialogElement.prototype)) {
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
          void closeTopLayer(dialog)
        }
        pressedOutside = false
      }
      dialog.addEventListener('pointerdown', onPointerDown)
      dialog.addEventListener('pointerup', onPointerUp)
      removeLightDismissFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown)
        dialog.removeEventListener('pointerup', onPointerUp)
      }
    }

    return () => {
      dialog.removeEventListener('close', handleClose)
      dialog.removeEventListener('cancel', handleCancel)
      removeLightDismissFallback?.()
    }
  }, [onClose])

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={headingId}
      className="project-dialog"
    >
      {project ? (
        <div>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-6 py-4 backdrop-blur-sm">
            <div className="flex items-center gap-2.5">
              <span className="font-mono-label text-xs font-medium text-[var(--accent-primary)]">
                {project.indexLabel}
              </span>
              <span className="font-mono-label text-xs text-[var(--text-secondary)]">
                {project.badge}
              </span>
            </div>

            <button
              type="button"
              autoFocus
              onClick={() => {
                if (dialogRef.current) void closeTopLayer(dialogRef.current)
              }}
              aria-label={`Fechar detalhes de ${project.title}`}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="p-6 sm:p-8">
            <h1
              id={headingId}
              className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              {project.title}
            </h1>

            <p className="mt-2 text-base font-semibold text-[var(--accent-primary)]">
              {project.tagline}
            </p>

            <div
              className={`mt-6 overflow-hidden rounded-xl border border-[var(--border-subtle)] ${
                project.imageFit === 'contain'
                  ? 'flex items-center justify-center bg-[#F4F0E8] p-8'
                  : 'bg-[var(--bg-surface-alt)]'
              }`}
            >
              <img
                src={project.image}
                alt={project.alt}
                width={project.width}
                height={project.height}
                className={
                  project.imageFit === 'contain'
                    ? 'max-h-56 w-auto object-contain'
                    : 'max-h-80 w-full object-cover object-top'
                }
              />
            </div>

            <p className="mt-6 text-base leading-relaxed text-[var(--text-secondary)]">
              {project.summary}
            </p>

            <h2 className="mt-6 font-display text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Destaques do projeto
            </h2>
            <ul role="list" className="m-0 mt-3 space-y-2.5 p-0 list-none">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <ul
              role="list"
              className="m-0 mt-6 flex flex-wrap gap-2 p-0 list-none"
            >
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 py-1 font-mono-label text-xs text-[var(--text-secondary)]"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-subtle)] pt-5">
              <button
                type="button"
                onClick={() => {
                  if (dialogRef.current) void closeTopLayer(dialogRef.current)
                }}
                className="zine-btn-secondary"
              >
                Fechar
              </button>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="zine-btn-primary"
              >
                <span>Abrir projeto ao vivo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
