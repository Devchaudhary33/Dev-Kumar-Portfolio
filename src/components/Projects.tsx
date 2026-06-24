import { projects } from '../data/portfolio'
import { ProjectCard } from './ProjectCard'
import { SectionHeading } from './SectionHeading'

export function Projects() {
  return (
    <section id="projects" className="section-shell">
      <SectionHeading eyebrow="04 / Selected work" title="Projects built to learn, solve, and make an impact." description="Each project represents a practical question: can this be clearer, faster, smarter, or genuinely more useful?" />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => <ProjectCard project={project} index={index} key={project.title} />)}
      </div>
    </section>
  )
}
