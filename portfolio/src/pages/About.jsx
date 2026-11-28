import { useLayoutEffect, useRef } from 'react'
import PageHeader from '../components/PageHeader'
import { profile } from '../data/profile'
import { observeScrollReveal } from '../utils/motion'

export default function About() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    return observeScrollReveal(sectionRef)
  }, [])

  return (
    <section ref={sectionRef}>
      <PageHeader title="About me" description={profile.aboutOverview} />

      <div className="space-y-5">
        {profile.about.map((section) => (
          <article
            key={section.number}
            className="reveal-item rounded-2xl border border-border bg-surface p-6 shadow-2xs transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:shadow-md sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center rounded-md bg-accent/10 px-2 py-1 font-mono text-xs font-semibold text-accent">
                {section.number}
              </span>
              <h2 className="font-display text-lg font-semibold tracking-tight text-text sm:text-xl">
                {section.title}
              </h2>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {section.content}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
