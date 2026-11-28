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
  { to: '/contact', label: 'Contact', icon: 'contact' },
]

function SidebarContent({ onNavigate }) {
  const socialLinks = [
    ...profile.socials,
    ...(profile.email ? [{ label: 'Email', url: `mailto:${profile.email}` }] : []),
  ]

  return (
    <div className="flex h-full flex-col justify-between bg-surface p-5">
      <div>
        <div className="border-b border-border pb-4">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span className="font-display text-base font-semibold tracking-tight text-text">
              {profile.name}
            </span>
          </div>
          <p className="mt-1 pl-5 font-mono text-xs text-muted">{profile.role}</p>
        </div>

        <nav aria-label="Primary navigation" className="mt-5 space-y-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                [
                  'group flex items-center gap-3 rounded-md border px-3 py-2 text-sm transition-colors',
                  isActive
                    ? 'border-border bg-bg font-medium text-text'
                    : 'border-transparent text-muted hover:bg-bg/70 hover:text-text',
                ].join(' ')
              }
            >
              {({ isActive }) => (
                <>
                  <NavIcon
                    name={item.icon}
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive ? 'text-accent' : 'text-muted group-hover:text-text'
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

      <div className="space-y-4 border-t border-border pt-4">
        <ThemeToggle />

        <div>
          <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-muted">
            Links
          </p>
          <div className="flex flex-wrap gap-2">
            {socialLinks.map((social) => {
              const isMailto = social.url.startsWith('mailto:')
              const iconName = isMailto ? 'contact' : social.label.toLowerCase()
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target={isMailto ? undefined : '_blank'}
                  rel={isMailto ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-accent/50 hover:text-text"
                >
                  <NavIcon name={iconName} className="h-3.5 w-3.5" />
                  <span>{social.label}</span>
                </a>
              )
            })}
          </div>
        </div>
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
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-surface px-4 md:hidden">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span className="font-display text-base font-semibold tracking-tight text-text">
            {profile.name}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle compact />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-sidebar"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-bg text-text transition-colors hover:border-accent/50"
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
      <aside className="hidden h-full w-64 shrink-0 border-r border-border bg-surface md:block">
        <SidebarContent />
      </aside>
    </>
  )
}
