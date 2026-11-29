import gsap from 'gsap'

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function runGsapContext(scopeRef, animate) {
  if (!scopeRef.current || prefersReducedMotion()) {
    return () => {}
  }

  const ctx = gsap.context(() => {
    animate(gsap)
  }, scopeRef)

  return () => ctx.revert()
}

function getScrollRoot(scope) {
  const main = scope.closest('main')
  if (!main || typeof window === 'undefined') return null
  const { overflowY } = window.getComputedStyle(main)
  return overflowY === 'auto' || overflowY === 'scroll' ? main : null
}

/**
 * Shared scroll-reveal animation used across all pages:
 * subtle upward slide + slight scale + opacity with GPU-only properties.
 */
export function observeScrollReveal(scopeRef, selector = '.reveal-item') {
  const scope = scopeRef.current
  if (
    !scope ||
    prefersReducedMotion() ||
    typeof IntersectionObserver === 'undefined'
  ) {
    return () => {}
  }

  const targets = Array.from(scope.querySelectorAll(selector))
  if (targets.length === 0) return () => {}

  const scrollRoot = getScrollRoot(scope)
  const ctx = gsap.context(() => {
    gsap.set(targets, { opacity: 0, y: 14, scale: 0.985 })
  }, scopeRef)

  const observer = new IntersectionObserver(
    (entries) => {
      const incoming = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => {
          observer.unobserve(entry.target)
          return entry.target
        })

      if (incoming.length === 0) return

      ctx.add(() => {
        gsap.to(incoming, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        })
      })
    },
    {
      root: scrollRoot,
      threshold: 0.05,
      rootMargin: '0px 0px -12px 0px',
    },
  )

  targets.forEach((el) => observer.observe(el))

  return () => {
    observer.disconnect()
    ctx.revert()
  }
}
