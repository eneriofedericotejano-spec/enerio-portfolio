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
        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-bg text-text transition-colors hover:border-accent/50"
      >
        <NavIcon name={isDark ? 'sun' : 'moon'} className="h-4 w-4" />
      </button>
    )
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={handleToggle}
      aria-label={nextLabel}
      className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-border bg-bg/70 px-3.5 py-2.5 text-xs text-text transition-colors hover:border-accent/40"
    >
      <span className="flex items-center gap-2.5 font-medium text-muted">
        <NavIcon
          name={isDark ? 'sun' : 'moon'}
          className={`h-4 w-4 ${isDark ? 'text-accent' : 'text-muted'}`}
        />
        <span className="text-text">Dark mode</span>
      </span>

      <span
        aria-hidden="true"
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 ${
          isDark ? 'bg-accent' : 'bg-border'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-surface shadow-xs transition-transform duration-200 ${
            isDark ? 'translate-x-4.5' : 'translate-x-0.5'
          }`}
        />
      </span>
    </button>
  )
}
