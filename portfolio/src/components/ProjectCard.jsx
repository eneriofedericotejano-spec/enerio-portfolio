import { useState } from 'react'
import { Link } from 'react-router'
import { NavIcon } from './Icons'
import ProjectStatusBadge from './ProjectStatusBadge'

export default function ProjectCard({ project }) {
  const [imgFailed, setImgFailed] = useState(false)
  const isContain = project.imageFit === 'contain'

  return (
    <article className="project-card reveal-item group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xs transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:shadow-md">
      <div className="aspect-[19/9] w-full overflow-hidden border-b border-border bg-bg">
        {project.image && !imgFailed ? (
          <img
            src={project.image}
            alt={`${project.name} screenshot`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.015] ${
              isContain ? 'object-contain' : 'object-cover object-center'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
            <NavIcon name="projects" className="h-6 w-6 text-muted" />
            <span className="font-mono text-xs text-muted">
              16:9 Screenshot ({project.name})
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-text transition-colors group-hover:text-accent">
            <Link
              to={`/projects/${project.id}`}
              className="after:absolute after:inset-0 focus-visible:outline-none"
            >
              {project.name}
            </Link>
          </h2>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
            {project.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
          <ProjectStatusBadge status={project.status} />

          <span className="inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors group-hover:text-accent">
            <span>View details</span>
            <NavIcon
              name="arrow-right"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </article>
  )
}
