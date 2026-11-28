import SkillIcon from './SkillIcon'

export default function SkillGroup({ category, items }) {
  return (
    <div className="skill-row grid grid-cols-1 gap-4 px-6 py-6 sm:px-8 sm:py-7 md:grid-cols-[230px_1fr] md:items-center md:gap-8">
      <div className="flex items-center gap-3">
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent"
          aria-hidden="true"
        />
        <h3 className="font-mono text-[13px] font-semibold uppercase tracking-wider text-muted">
          {category}
        </h3>
      </div>

      <ul className="flex flex-wrap gap-3">
        {items.map((skill) => (
          <li
            key={skill.name}
            className="inline-flex items-center gap-3 rounded-xl border border-border bg-bg/70 px-4 py-2.5 text-[15px] font-medium text-text transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface hover:shadow-xs"
          >
            <SkillIcon name={skill.icon} className="h-5 w-5 shrink-0" />
            <span>{skill.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
