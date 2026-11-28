import { useLayoutEffect, useRef } from 'react'
import PageHeader from '../components/PageHeader'
import ProjectCard from '../components/ProjectCard'
import { projects, projectsOverview } from '../data/projects'
import { observeScrollReveal } from '../utils/motion'

export default function Projects() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    return observeScrollReveal(sectionRef)
  }, [])

  return (
    <section ref={sectionRef}>
      <PageHeader title="Projects" description={projectsOverview} />

      <div className="projects-grid grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
