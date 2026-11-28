import { useEffect, useState } from 'react'
import { NavIcon } from './Icons'

const STORAGE_KEY = 'theme'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function ThemeToggle({ compact = false }) {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const isDark = theme === 'dark'
  const nextLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode'

  const handleToggle = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleToggle}
        aria-label={nextLabel}
        title={nextLabel}
        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-bg text-text transition-colors hover:border-accent/50"
      >
        <NavIcon name={isDark ? 'sun' : 'moon'} className="h-4 w-4" />
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={nextLabel}
      className="flex w-full items-center justify-between rounded-md border border-border bg-bg px-3 py-2 text-xs text-text transition-colors hover:border-accent/50"
    >
      <span className="flex items-center gap-2 font-medium">
        <NavIcon name={isDark ? 'sun' : 'moon'} className="h-3.5 w-3.5 text-accent" />
        <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
      </span>
      <span className="font-mono text-[11px] uppercase text-muted">
        {isDark ? 'Dark' : 'Light'}
      </span>
    </button>
  )
}
