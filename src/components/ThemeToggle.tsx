import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useMessages } from '../i18n/locale'

type Scheme = 'light' | 'dark'

function getStoredScheme(): Scheme {
  if (typeof window === 'undefined') return 'light'
  try {
    return window.localStorage.getItem('color-scheme') === 'dark'
      ? 'dark'
      : 'light'
  } catch {
    return 'light'
  }
}

function applySchemeMeta(value: Scheme) {
  const root = document.documentElement
  root.setAttribute('data-theme', value)
  root.style.colorScheme = value
}

export function ThemeToggle() {
  const t = useMessages()
  const [mounted, setMounted] = useState(false)
  const [resolvedScheme, setResolvedScheme] = useState<Scheme>('light')

  useEffect(() => {
    const initial = getStoredScheme()
    applySchemeMeta(initial)
    setResolvedScheme(initial)
    setMounted(true)

    const handleStorage = (event: StorageEvent) => {
      if (event.key === 'color-scheme') {
        const next: Scheme = event.newValue === 'dark' ? 'dark' : 'light'
        applySchemeMeta(next)
        setResolvedScheme(next)
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => {
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  function handleToggle() {
    const next: Scheme = resolvedScheme === 'dark' ? 'light' : 'dark'
    try {
      window.localStorage.setItem('color-scheme', next)
    } catch {
      // Ignore storage access errors
    }
    applySchemeMeta(next)
    setResolvedScheme(next)
  }

  const label =
    mounted && resolvedScheme === 'dark' ? t.header.toLight : t.header.toDark

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-transparent text-[var(--text-secondary)] transition-colors hover:border-[var(--border-subtle)] hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)] cursor-pointer"
    >
      {mounted && resolvedScheme === 'dark' ? (
        <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
      ) : (
        <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
    </button>
  )
}
