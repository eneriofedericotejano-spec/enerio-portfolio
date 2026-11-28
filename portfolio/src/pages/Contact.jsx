import { useLayoutEffect, useRef } from 'react'
import { NavIcon } from '../components/Icons'
import PageHeader from '../components/PageHeader'
import { profile } from '../data/profile'
import { observeScrollReveal } from '../utils/motion'

export default function Contact() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    return observeScrollReveal(sectionRef)
  }, [])

  return (
    <section ref={sectionRef}>
      <PageHeader label="Get in Touch" title="Contact" />

      <div className="max-w-2xl space-y-5">
        {profile.email && (
          <a
            href={`mailto:${profile.email}`}
            className="reveal-item group flex items-center justify-between rounded-2xl border border-border bg-surface p-5 shadow-2xs transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-bg text-accent">
                <NavIcon name="contact" className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  Email
                </p>
                <p className="mt-0.5 text-base font-medium text-text">
                  {profile.email}
                </p>
              </div>
            </div>
            <NavIcon
              name="external"
              className="h-4 w-4 text-muted transition-colors group-hover:text-accent"
            />
          </a>
        )}

        <div className="reveal-item rounded-2xl border border-border bg-surface p-5 shadow-2xs transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:shadow-md">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Socials
          </p>
          <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text transition-[transform,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/50"
              >
                <span className="flex items-center gap-2.5 font-medium">
                  <NavIcon
                    name={social.label.toLowerCase()}
                    className="h-4 w-4 text-muted transition-colors group-hover:text-accent"
                  />
                  {social.label}
                </span>
                <NavIcon
                  name="external"
                  className="h-3.5 w-3.5 text-muted transition-colors group-hover:text-accent"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
