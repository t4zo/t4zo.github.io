import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

type Scheme = 'light' | 'dark'

function getSystemScheme(): Scheme {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function getEffectiveScheme(): Scheme {
  if (typeof window === 'undefined') return 'light'
  try {
    const stored = window.localStorage.getItem('color-scheme')
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // Ignore storage access errors
  }
  return getSystemScheme()
}

function applySchemeMeta(value: 'light' | 'dark' | 'light dark') {
  const meta = document.querySelector('meta[name="color-scheme"]')
  if (meta) {
    meta.setAttribute('content', value)
  }
}

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const [resolvedScheme, setResolvedScheme] = useState<Scheme>('light')

  useEffect(() => {
    setMounted(true)
    setResolvedScheme(getEffectiveScheme())

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const syncScheme = () => {
      setResolvedScheme(getEffectiveScheme())
    }

    const handleStorage = (event: StorageEvent) => {
      if (event.key === 'color-scheme') {
        const stored = event.newValue
        applySchemeMeta(
          stored === 'light' || stored === 'dark' ? stored : 'light dark',
        )
        syncScheme()
      }
    }

    mediaQuery.addEventListener('change', syncScheme)
    window.addEventListener('storage', handleStorage)

    return () => {
      mediaQuery.removeEventListener('change', syncScheme)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  function handleToggle() {
    const current = getEffectiveScheme()
    const target: Scheme = current === 'dark' ? 'light' : 'dark'
    const system = getSystemScheme()

    try {
      if (target === system) {
        window.localStorage.removeItem('color-scheme')
        applySchemeMeta('light dark')
      } else {
        window.localStorage.setItem('color-scheme', target)
        applySchemeMeta(target)
      }
    } catch {
      applySchemeMeta(target)
    }

    setResolvedScheme(target)
  }

  const label = !mounted
    ? 'Alternar tema claro ou escuro'
    : resolvedScheme === 'dark'
      ? 'Mudar para tema claro'
      : 'Mudar para tema escuro'

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-alt)] cursor-pointer"
    >
      {mounted && resolvedScheme === 'dark' ? (
        <>
          <Sun className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          <span className="hidden sm:inline font-mono-label text-xs">Claro</span>
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          <span className="hidden sm:inline font-mono-label text-xs">Escuro</span>
        </>
      )}
    </button>
  )
}
