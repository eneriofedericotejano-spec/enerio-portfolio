export default function ProjectStatusBadge({ status }) {
  if (!status) return null

  const isCompleted = status.toLowerCase() === 'completed'

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium ${
        isCompleted
          ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
          : 'border-accent/25 bg-accent/10 text-accent'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isCompleted ? 'bg-emerald-500' : 'bg-accent'
        }`}
        aria-hidden="true"
      />
      <span>{status}</span>
    </span>
  )
}
