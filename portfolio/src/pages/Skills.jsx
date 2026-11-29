import { useLayoutEffect, useRef } from 'react'
import PageHeader from '../components/PageHeader'
import SkillIcon from '../components/SkillIcon'
import { skillsOverview, softSkills, techStack } from '../data/skills'
import { observeScrollReveal } from '../utils/motion'

export default function Skills() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    return observeScrollReveal(sectionRef)
  }, [])

  return (
    <section ref={sectionRef}>
      <PageHeader title="Skills" description={skillsOverview} />

      <div className="space-y-10">
        {/* Tech Stack (Uncategorized Icon Grid with Hover Tooltip) */}
        <div className="reveal-item">
          <div className="mb-4 flex items-center gap-3">
            <span
              className="h-5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-text">
              Tech Stack
            </h2>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-4 shadow-2xs transition-[border-color] duration-300 ease-out hover:border-accent/35 sm:p-8">
            <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-5 lg:grid-cols-6">
              {techStack.map((skill) => (
                <li key={skill.name} className="flex justify-center">
                  <button
                    type="button"
                    aria-label={skill.name}
                    className="group relative flex w-full flex-col items-center justify-center rounded-2xl border border-transparent bg-bg/50 px-2 py-3 text-text transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:border-border hover:bg-bg hover:shadow-sm focus-visible:border-accent/50 focus-visible:outline-none sm:h-24 sm:w-24 sm:p-0"
                  >
                    <SkillIcon
                      name={skill.icon}
                      className="h-10 w-10 transition-transform duration-200 ease-out group-hover:scale-105 sm:h-14 sm:w-14"
                    />

                    <span className="mt-2 w-full truncate text-center text-[11px] font-medium text-muted sm:hidden">
                      {skill.name}
                    </span>

                    {/* Hover / Focus Tooltip (Desktop/Tablet) */}
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute -top-10 left-1/2 z-20 hidden -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg bg-text px-2.5 py-1 font-mono text-xs font-medium text-bg opacity-0 shadow-md transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100 sm:block"
                    >
                      {skill.name}
                      <span
                        className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-text"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Soft Skills */}
        {softSkills.length > 0 && (
          <div>
            <div className="reveal-item mb-4 flex items-center gap-3">
              <span
                className="h-5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-text">
                Soft Skills
              </h2>
            </div>

            <div className="space-y-3.5">
              {softSkills.map((skill) => (
                <article
                  key={skill.name}
                  className="reveal-item flex items-start gap-4 rounded-2xl border border-border bg-surface px-5 py-4 shadow-2xs transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:shadow-md sm:items-center sm:px-6 sm:py-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent sm:h-12 sm:w-12">
                    <SkillIcon name={skill.icon} className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base font-semibold tracking-tight text-text sm:text-lg">
                      {skill.name}
                    </h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted">
                      {skill.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
