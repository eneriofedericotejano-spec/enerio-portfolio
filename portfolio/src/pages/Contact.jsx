import { useLayoutEffect, useRef, useState } from 'react'
import { NavIcon } from '../components/Icons'
import PageHeader from '../components/PageHeader'
import { getEmailComposeUrl, profile } from '../data/profile'
import { observeScrollReveal } from '../utils/motion'

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const SOCIAL_BADGE_STYLES = {
  github: 'bg-text/5 text-text border-border',
  linkedin: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20',
  facebook:
    'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
}

export default function Contact() {
  const sectionRef = useRef(null)
  const [form, setForm] = useState(INITIAL_FORM)
  const [composeUrl, setComposeUrl] = useState('')

  useLayoutEffect(() => {
    return observeScrollReveal(sectionRef)
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (composeUrl) setComposeUrl('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const mailSubject =
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    const mailBody = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      '',
      form.message.trim(),
    ].join('\n')

    const url = getEmailComposeUrl(mailSubject, mailBody)
    setComposeUrl(url)

    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  const emailHref = getEmailComposeUrl()
  const directChannels = [
    ...(emailHref
      ? [
          {
            key: 'email',
            eyebrow: 'Direct Mail',
            label: 'Email',
            href: emailHref,
            icon: 'contact',
            badgeClass: 'bg-accent/10 text-accent border-accent/20',
            external: true,
          },
        ]
      : []),
    ...profile.socials.map((social) => {
      const key = social.label.toLowerCase()
      return {
        key: social.label,
        eyebrow: social.eyebrow || 'Social',
        label: social.label,
        href: social.url,
        icon: key,
        badgeClass:
          SOCIAL_BADGE_STYLES[key] || 'bg-bg text-muted border-border',
        external: true,
      }
    }),
  ]

  return (
    <section ref={sectionRef}>
      <PageHeader title="Contact" description={profile.contactOverview} />

      {/* Contact Form Card */}
      <div className="reveal-item rounded-2xl border border-border bg-surface p-6 shadow-2xs sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] font-medium uppercase tracking-wider text-muted"
              >
                Your Name <span className="text-accent">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="e.g., John Doe"
                className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-text placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[11px] font-medium uppercase tracking-wider text-muted"
              >
                Email Address <span className="text-accent">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-text placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block font-mono text-[11px] font-medium uppercase tracking-wider text-muted"
            >
              Subject or Project Type
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={form.subject}
              onChange={handleChange}
              placeholder="e.g., Full-Stack Web Architecture, Consulting, or General Inquiry"
              className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-text placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-mono text-[11px] font-medium uppercase tracking-wider text-muted"
            >
              Your Message <span className="text-accent">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project, timeline, or inquiry..."
              className="mt-2 w-full resize-y rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
            />
          </div>

          {composeUrl && (
            <div
              role="status"
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-400"
            >
              <span className="inline-flex items-center gap-2">
                <NavIcon name="check-circle" className="h-4 w-4 shrink-0" />
                <span>Your message is ready to send in Gmail.</span>
              </span>
              <a
                href={composeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:opacity-80"
              >
                Open Gmail
              </a>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="inline-flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Usually responds within 24 hours
              </span>
            </div>

            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-accent/25 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Send Message</span>
              <NavIcon name="send" className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Divider */}
      <div className="reveal-item my-8 flex items-center gap-4">
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          Or connect directly
        </span>
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>

      {/* Direct Connect 2x2 Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {directChannels.map((channel) => (
          <a
            key={channel.key}
            href={channel.href}
            target={channel.external ? '_blank' : undefined}
            rel={channel.external ? 'noopener noreferrer' : undefined}
            className="reveal-item group flex items-center justify-between rounded-2xl border border-border bg-surface px-5 py-4 shadow-2xs transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:shadow-md"
          >
            <div className="flex min-w-0 items-center gap-4">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${channel.badgeClass}`}
              >
                <NavIcon name={channel.icon} className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  {channel.eyebrow}
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-text sm:text-base">
                  {channel.label}
                </p>
              </div>
            </div>

            <NavIcon
              name="external"
              className="ml-3 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent"
            />
          </a>
        ))}
      </div>
    </section>
  )
}
