export default function PageHeader({ label, title, description }) {
  return (
    <header className="reveal-item mb-8 border-b border-border pb-5">
      {label && (
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          {label}
        </p>
      )}
      <h1
        className={`${label ? 'mt-1.5 ' : ''}text-3xl font-semibold tracking-tight text-text sm:text-4xl`}
      >
        {title}
      </h1>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      )}
    </header>
  )
}
