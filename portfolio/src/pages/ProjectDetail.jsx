import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { NavIcon } from '../components/Icons'
import ProjectStatusBadge from '../components/ProjectStatusBadge'
import SkillIcon from '../components/SkillIcon'
import ThemeToggle from '../components/ThemeToggle'
import { projects } from '../data/projects'
import { getSkillIconName } from '../data/skills'
import { observeScrollReveal } from '../utils/motion'

export default function ProjectDetail() {
  const { projectId } = useParams()
  const [imgFailed, setImgFailed] = useState(false)
  const sectionRef = useRef(null)

  const projectIndex = projects.findIndex((item) => item.id === projectId)
  const project = projectIndex >= 0 ? projects[projectIndex] : null
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null
  const nextProject =
    projectIndex >= 0 && projectIndex < projects.length - 1
      ? projects[projectIndex + 1]
      : null

  useLayoutEffect(() => {
    return observeScrollReveal(sectionRef)
  }, [projectId])

  if (!project) {
    return (
      <section ref={sectionRef} className="space-y-6">
        <div className="reveal-item flex items-center justify-between gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2 text-sm font-medium text-text shadow-2xs transition-colors hover:border-accent/40 hover:text-accent"
          >
            <NavIcon name="arrow-left" className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>
          <ThemeToggle compact />
        </div>

        <div className="reveal-item rounded-2xl border border-border bg-surface p-8 text-center shadow-2xs">
          <h1 className="font-display text-2xl font-semibold text-text">
            Project not found
          </h1>
          <p className="mt-2 text-sm text-muted">
            The project you are looking for does not exist or may have been moved.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section ref={sectionRef} className="w-full space-y-6">
      {/* Top Bar */}
      <div className="reveal-item flex items-center justify-between gap-4">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2 text-sm font-medium text-text shadow-2xs transition-[transform,border-color,color] duration-200 hover:-translate-x-0.5 hover:border-accent/40 hover:text-accent"
        >
          <NavIcon name="arrow-left" className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
        <ThemeToggle compact />
      </div>

      {/* Balanced 2-Column Layout: Left (Full Uncropped Image + Tech Stack), Right (Spacious Details) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left Column */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {/* Natural-aspect edge-to-edge image (zero cropping, zero padding gaps) */}
          <div className="reveal-item overflow-hidden rounded-2xl border border-border bg-surface shadow-2xs">
            {project.image && !imgFailed ? (
              <img
                src={project.image}
                alt={`${project.name} preview`}
                onError={() => setImgFailed(true)}
                className="block h-auto w-full"
              />
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 bg-bg px-4 text-center">
                <NavIcon name="projects" className="h-10 w-10 text-muted" />
                <span className="font-mono text-xs text-muted">
                  16:9 Screenshot ({project.name})
                </span>
              </div>
            )}
          </div>

          {/* Tech Stack with Icons */}
          <div className="reveal-item flex-1 rounded-2xl border border-border bg-surface p-5 shadow-2xs sm:p-6">
            <div className="flex items-center gap-2.5">
              <span
                className="h-4 w-1 rounded-full bg-accent"
                aria-hidden="true"
              />
              <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-text">
                Tech Stack
              </h2>
            </div>

            <ul
              className="mt-4 flex flex-wrap gap-2.5"
              aria-label="Tech stack"
            >
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-border bg-bg/70 px-3.5 py-2 text-sm font-medium text-text transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface"
                >
                  <SkillIcon
                    name={getSkillIconName(tech)}
                    className="h-5 w-5 shrink-0"
                  />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Spacious Project Details */}
        <div className="reveal-item flex flex-col justify-center rounded-2xl border border-border bg-surface p-6 shadow-2xs sm:p-8 lg:col-span-7">
          {project.status && (
            <div className="mb-4">
              <ProjectStatusBadge status={project.status} />
            </div>
          )}

          <h1 className="font-display text-2xl font-bold tracking-tight text-text sm:text-3xl lg:text-4xl">
            {project.name}
          </h1>

          <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-muted sm:text-[17px]">
            {project.fullDescription || project.description}
          </p>
        </div>
      </div>

      {/* Bottom Project Navigation */}
      <div className="reveal-item flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        {prevProject ? (
          <Link
            to={`/projects/${prevProject.id}`}
            className="group inline-flex items-center gap-2.5 rounded-xl border border-border bg-surface px-4 py-2.5 text-[15px] font-semibold text-text shadow-2xs transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent sm:text-base"
          >
            <NavIcon
              name="arrow-left"
              className="h-4.5 w-4.5 text-muted transition-all duration-200 group-hover:-translate-x-0.5 group-hover:text-accent"
            />
            <span>{prevProject.name}</span>
          </Link>
        ) : (
          <span />
        )}

        {nextProject ? (
          <Link
            to={`/projects/${nextProject.id}`}
            className="group inline-flex items-center gap-2.5 rounded-xl border border-border bg-surface px-4 py-2.5 text-[15px] font-semibold text-text shadow-2xs transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent sm:text-base"
          >
            <span>{nextProject.name}</span>
            <NavIcon
              name="arrow-right"
              className="h-4.5 w-4.5 text-accent transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        ) : (
          <span />
        )}
      </div>
    </section>
  )
}
