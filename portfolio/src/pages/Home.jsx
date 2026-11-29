import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { NavIcon } from '../components/Icons'
import { profile } from '../data/profile'
import {
  observeScrollReveal,
  prefersReducedMotion,
  runGsapContext,
} from '../utils/motion'

function PortraitCard() {
  const [avatarFailed, setAvatarFailed] = useState(false)

  return (
    <div className="home-portrait-item relative h-56 w-56 shrink-0 overflow-hidden rounded-2xl border-4 border-surface bg-surface shadow-[0_14px_45px_-8px_rgba(242,86,29,0.24)] ring-1 ring-border/70 sm:h-64 sm:w-64 xl:h-72 xl:w-72">
      {profile.avatar && !avatarFailed ? (
        <img
          src={profile.avatar}
          alt={`${profile.name} portrait`}
          width="720"
          height="718"
          decoding="async"
          fetchPriority="high"
          onError={() => setAvatarFailed(true)}
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted">
          <NavIcon name="about" className="h-10 w-10" />
          <span className="font-mono text-xs">Photo</span>
        </div>
      )}

      {profile.location && (
        <div className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-surface/95 px-2.5 py-1 text-[11px] font-medium text-text shadow-sm">
          <span
            className="h-1.5 w-1.5 rounded-full bg-emerald-500"
            aria-hidden="true"
          />
          <span>{profile.location}</span>
        </div>
      )}
    </div>
  )
}

let hasPlayedHeroIntro = false

export default function Home() {
  const containerRef = useRef(null)
  const nameTextRef = useRef(null)
  const cursorRef = useRef(null)
  const reducedMotion = prefersReducedMotion()
  const skipTypewriter = reducedMotion || hasPlayedHeroIntro
  const introLines = profile.intro.split('\n').filter(Boolean)

  useLayoutEffect(() => {
    const cleanupScroll = observeScrollReveal(containerRef, '.reveal-item')
    const cleanupHero = runGsapContext(containerRef, (gsap) => {
      const fullName = profile.name
      const tl = gsap.timeline()

      if (skipTypewriter) {
        hasPlayedHeroIntro = true
        if (nameTextRef.current) {
          nameTextRef.current.textContent = fullName
        }

        tl.from(
          '.home-top-item, .home-portrait-item, .home-subtext-line, .home-cta-item',
          {
            opacity: 0,
            y: 12,
            duration: 0.34,
            stagger: 0.05,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
        )
        return
      }

      hasPlayedHeroIntro = true
      const counter = { value: 0 }
      let lastCount = -1

      if (nameTextRef.current) {
        nameTextRef.current.textContent = ''
      }

      tl.from('.home-top-item', {
        opacity: 0,
        y: 12,
        duration: 0.36,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      })
        .from(
          '.home-portrait-item',
          {
            opacity: 0,
            y: 16,
            scale: 0.985,
            duration: 0.45,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          0.08,
        )
        .to(
          counter,
          {
            value: fullName.length,
            duration: fullName.length * 0.036,
            ease: 'none',
            onUpdate: () => {
              const next = Math.round(counter.value)
              if (next !== lastCount && nameTextRef.current) {
                lastCount = next
                nameTextRef.current.textContent = fullName.slice(0, next)
              }
            },
            onComplete: () => {
              if (nameTextRef.current) {
                nameTextRef.current.textContent = fullName
              }
              if (cursorRef.current) {
                gsap.to(cursorRef.current, {
                  opacity: 0,
                  duration: 0.25,
                  ease: 'power1.out',
                })
              }
            },
          },
          0.08,
        )
        .from(
          '.home-subtext-line',
          {
            opacity: 0,
            y: 12,
            duration: 0.42,
            stagger: 0.12,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          0.72,
        )
        .from(
          '.home-cta-item',
          {
            opacity: 0,
            y: 12,
            duration: 0.36,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          0.9,
        )
    })

    return () => {
      cleanupScroll()
      cleanupHero()
    }
  }, [skipTypewriter])

  return (
    <section
      ref={containerRef}
      className="home-intro flex w-full flex-col justify-center"
    >
      {/* Hero split: Texts on the left, Portrait on the right */}
      <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:text-left">
        <div className="min-w-0 flex-1">
          {/* Status pills */}
          <div className="home-top-item flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 shadow-2xs">
              <span
                className="h-2 w-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-medium text-muted">
                {profile.role}
              </span>
            </div>

            {profile.availability && (
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-500"
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {profile.availability}
                </span>
              </div>
            )}
          </div>

          {/* Hero heading with zero-rerender typewriter animation */}
          <h1
            aria-label={profile.name}
            className="mt-5 min-h-[1.2em] text-3xl font-bold tracking-tight text-text sm:text-4xl xl:text-5xl"
          >
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden="true">
              <span ref={nameTextRef}>
                {skipTypewriter ? profile.name : ''}
              </span>
              {!skipTypewriter && (
                <span
                  ref={cursorRef}
                  className="ml-0.5 inline-block h-[0.88em] w-[3px] translate-y-[0.08em] animate-pulse rounded-full bg-accent"
                />
              )}
            </span>
          </h1>

          {/* Complementary line-by-line subtext reveal */}
          <div className="mt-4 max-w-xl space-y-1 text-base leading-relaxed text-muted sm:text-lg lg:mx-0 mx-auto">
            {introLines.map((line, index) => (
              <p key={index} className="home-subtext-line">
                {line}
              </p>
            ))}
          </div>

          {/* Action buttons */}
          <div className="home-cta-item mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-accent/25 transition-all hover:brightness-110"
            >
              <span>Explore Projects</span>
              <NavIcon name="arrow-right" className="h-4 w-4" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-text shadow-2xs transition-colors hover:border-accent/40"
            >
              <NavIcon name="message" className="h-4 w-4 text-muted" />
              <span>Get in Touch</span>
            </Link>
          </div>
        </div>

        {/* Right portrait card */}
        <PortraitCard />
      </div>

      {/* 4 Highlight cards */}
      {profile.highlights?.length > 0 && (
        <div className="mt-10 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profile.highlights.map((item) => (
            <div
              key={item.label}
              className="home-stat-card reveal-item flex flex-col items-center justify-center rounded-2xl border border-border bg-surface/90 px-4 py-5 text-center shadow-2xs transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:shadow-md"
            >
              <div className="flex items-center justify-center gap-2">
                <span className="font-display text-2xl font-bold tracking-tight text-accent sm:text-3xl">
                  {item.value}
                </span>
                <NavIcon
                  name={item.icon}
                  className="h-5 w-5 text-accent/80"
                />
              </div>
              <p className="mt-2 text-xs font-semibold text-text">
                {item.label}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">{item.sublabel}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
