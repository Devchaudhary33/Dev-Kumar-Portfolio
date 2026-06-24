import { motion } from 'framer-motion'
import { FiBookOpen, FiCode, FiCpu, FiLayers } from 'react-icons/fi'
import { SectionHeading } from './SectionHeading'

const strengths = [
  { icon: FiCode, title: 'Frontend craft', text: 'Responsive, accessible interfaces with React and modern CSS.' },
  { icon: FiLayers, title: 'Full-stack thinking', text: 'APIs, application logic, data models, and useful integrations.' },
  { icon: FiCpu, title: 'AI curiosity', text: 'Hands-on experience building computer vision and ML projects.' },
] as const

export function About() {
  return (
    <section id="about" className="section-shell">
      <SectionHeading eyebrow="01 / About" title="Engineering with curiosity and a clear sense of purpose." />
      <div className="grid gap-6 xl:grid-cols-[1.15fr_.85fr]">
        <motion.div className="glass-card p-7 sm:p-9" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-lg leading-9 text-slate-700 dark:text-white/65">
            I am Dev Kumar, a passionate Full Stack Developer and B.Tech Computer Science Engineering student at COER University. I enjoy building modern web applications, solving real-world problems, and continuously learning new technologies.
          </p>
          <p className="mt-5 leading-8 text-slate-600 dark:text-white/50">
            I have experience in frontend development, backend development, database management, and AI-based projects. My goal is to become a skilled software engineer and contribute to impactful technology solutions.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {strengths.map(({ icon: Icon, title, text }) => (
              <div className="rounded-2xl border border-black/5 bg-black/[.025] p-4 dark:border-white/5 dark:bg-white/[.025]" key={title}>
                <Icon className="text-xl text-accent" />
                <h3 className="mt-4 font-bold text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-white/40">{text}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="glass-card relative overflow-hidden p-7 sm:p-9" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} viewport={{ once: true }}>
          <FiBookOpen className="text-3xl text-accent" />
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-white/35">Education</p>
          <h3 className="mt-3 text-2xl font-extrabold text-slate-950 dark:text-white">Bachelor of Technology</h3>
          <p className="mt-1 text-slate-600 dark:text-white/55">Computer Science Engineering</p>
          <div className="my-7 h-px bg-black/5 dark:bg-white/10" />
          <p className="font-bold text-slate-950 dark:text-white">COER University</p>
          <p className="mt-2 font-mono text-sm text-accent">2023 — Present</p>
          <div className="absolute -bottom-16 -right-12 text-[10rem] font-extrabold leading-none text-black/[.025] dark:text-white/[.025]">23</div>
        </motion.div>
      </div>
    </section>
  )
}
