import { useLayoutEffect, useRef } from 'react'
import PageHeader from '../components/PageHeader'
import { education, experience } from '../data/experience'
import { observeScrollReveal } from '../utils/motion'

function TimelineSection({ heading, items }) {
  return (
    <div>
      <h2 className="reveal-item mb-4 font-mono text-xs font-medium uppercase tracking-wider text-muted">
        {heading}
      </h2>

      <div className="space-y-4 border-l border-border pl-5">
        {items.map((item) => (
          <article
            key={item.id}
            className="reveal-item relative rounded-2xl border border-border bg-surface p-5 shadow-2xs transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:shadow-md"
          >
            <span
              className="absolute -left-[25px] top-6 h-2.5 w-2.5 rounded-full border-2 border-surface bg-accent"
              aria-hidden="true"
            />

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold tracking-tight text-text">
                {item.title}
              </h3>
              <span className="rounded border border-border bg-bg px-2 py-0.5 font-mono text-xs text-muted">
                {item.date}
              </span>
            </div>

            <p className="mt-1 font-mono text-xs text-accent">{item.place}</p>

            {item.description && (
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}

export default function Experience() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    return observeScrollReveal(sectionRef)
  }, [])

  return (
    <section ref={sectionRef}>
      <PageHeader label="Background" title="Experience" />

      <div className="space-y-10">
        <TimelineSection heading="Work & Experience" items={experience} />
        <TimelineSection heading="Education" items={education} />
      </div>
    </section>
  )
}
