import { useLayoutEffect, useRef, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { testimonials, testimonialsOverview } from '../data/testimonials'
import { observeScrollReveal } from '../utils/motion'

function TestimonialAvatar({ avatar, name, initials }) {
  const [imgFailed, setImgFailed] = useState(false)

  if (avatar && !imgFailed) {
    return (
      <img
        src={avatar}
        alt={name}
        width="40"
        height="40"
        decoding="async"
        onError={() => setImgFailed(true)}
        className="h-10 w-10 shrink-0 rounded-full border border-border object-cover"
      />
    )
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-accent/10 font-display text-xs font-semibold tracking-tight text-accent"
    >
      {initials}
    </div>
  )
}

export default function Testimonials() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    return observeScrollReveal(sectionRef)
  }, [])

  return (
    <section ref={sectionRef}>
      <PageHeader title="Testimonials" description={testimonialsOverview} />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {testimonials.map((item) => (
          <article
            key={item.id}
            className="reveal-item flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-2xs transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:shadow-md sm:p-7"
          >
            <blockquote className="text-[15px] leading-relaxed text-text sm:text-base">
              &ldquo;{item.quote}&rdquo;
            </blockquote>

            <div className="mt-6 flex items-center gap-3.5 border-t border-border/70 pt-4">
              <TestimonialAvatar
                avatar={item.avatar}
                name={item.name}
                initials={item.initials}
              />
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold tracking-tight text-text">
                  {item.name}
                </p>
                <p className="truncate text-xs text-muted">{item.role}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
