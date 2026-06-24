import { motion } from 'framer-motion'
import { FiArrowUpRight, FiGithub } from 'react-icons/fi'

interface ProjectCardProps {
  project: {
    title: string
    description: string
    technologies: readonly string[]
    category: string
    accent: string
    github?: string
  }
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const link = project.github ?? 'https://github.com/Devchaudhary33'

  return (
    <motion.article
      className="project-card group"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: (index % 3) * 0.08 }}
      viewport={{ once: true, amount: 0.15 }}
    >
      <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.accent}`}>
        <img className="h-full w-full object-cover opacity-55 mix-blend-luminosity transition duration-700 group-hover:scale-105 group-hover:opacity-35" src="/project-placeholder.svg" alt={`${project.title} screenshot placeholder`} loading="lazy" />
        <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/70 backdrop-blur-md">{project.category}</div>
        <a className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white text-black opacity-0 transition group-hover:opacity-100" href={link} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} repository`}>
          <FiArrowUpRight />
        </a>
        <span className="absolute bottom-4 right-5 font-mono text-xs text-white/30">0{index + 1}</span>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-extrabold text-slate-950 dark:text-white">{project.title}</h3>
          <FiGithub className="mt-1 shrink-0 text-slate-400 dark:text-white/30" />
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-white/45">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => <span className="tech-pill" key={technology}>{technology}</span>)}
        </div>
      </div>
    </motion.article>
  )
}
