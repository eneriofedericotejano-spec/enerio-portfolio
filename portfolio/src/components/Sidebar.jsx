import { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import { profile } from '../data/profile'
import { NavIcon } from './Icons'
import ThemeToggle from './ThemeToggle'

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: 'home', end: true },
  { to: '/about', label: 'About me', icon: 'about' },
  { to: '/skills', label: 'Skills', icon: 'skills' },
  { to: '/projects', label: 'Projects', icon: 'projects' },
  { to: '/experience', label: 'Experience', icon: 'experience' },
  { to: '/testimonials', label: 'Testimonials', icon: 'testimonials' },
  { to: '/contact', label: 'Contact', icon: 'contact' },
]

function SidebarContent({ onNavigate }) {
  return (
    <div className="flex h-full flex-col justify-between bg-surface p-5">
      <div>
        <div className="flex items-center gap-3 pb-6">
          <img
            src="/lugu.png"
            alt=""
            width="36"
            height="36"
            decoding="async"
            className="h-9 w-9 shrink-0 rounded-xl object-cover"
          />
          <div className="min-w-0">
            <p className="font-display text-[13.5px] font-semibold leading-snug tracking-tight text-text">
              {profile.name}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-muted">
              {profile.role}
            </p>
          </div>
        </div>

        <nav aria-label="Primary navigation" className="space-y-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                [
                  'group flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors',
                  isActive
                    ? 'border-accent/20 bg-accent/10 font-medium text-text'
                    : 'border-transparent text-muted hover:bg-bg/80 hover:text-text',
                ].join(' ')
              }
            >
              {({ isActive }) => (
                <>
                  <NavIcon
                    name={item.icon}
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive
                        ? 'text-text'
                        : 'text-muted group-hover:text-text'
                    }`}
                  />
                  <span className="flex-1">{item.label}</span>
                  {isActive && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="border-t border-border/70 pt-4">
        <ThemeToggle />
      </div>
    </div>
  )
}

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (!mobileOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  return (
    <>
      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface px-4 md:hidden">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <img
            src="/lugu.png"
            alt=""
            width="32"
            height="32"
            decoding="async"
            className="h-8 w-8 shrink-0 rounded-lg object-cover"
          />
          <span className="truncate font-display text-sm font-semibold tracking-tight text-text">
            {profile.name}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle compact />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-sidebar"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-bg text-text transition-colors hover:border-accent/50"
          >
            <NavIcon name={mobileOpen ? 'close' : 'menu'} className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside
            id="mobile-sidebar"
            className="relative z-50 h-full w-64 max-w-[80vw] border-r border-border bg-surface"
          >
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      {/* Desktop fixed sidebar */}
      <aside className="hidden h-full w-[272px] shrink-0 border-r border-border bg-surface md:block">
        <SidebarContent />
      </aside>
    </>
  )
}
