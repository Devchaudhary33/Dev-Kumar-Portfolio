import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { internships } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="section-shell">
      <SectionHeading eyebrow="03 / Experience" title="Learning in real teams, shipping in the real world." />
      <div className="glass-card overflow-hidden">
        {internships.map((item, index) => (
          <motion.div
            className="group grid gap-4 border-b border-black/5 p-6 last:border-0 dark:border-white/5 sm:grid-cols-[70px_1fr_auto] sm:items-center sm:p-8"
            key={item.company}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            viewport={{ once: true }}
          >
            <span className="font-mono text-xs text-accent">{item.index}</span>
            <div>
              <h3 className="text-xl font-bold text-slate-950 transition group-hover:text-accent dark:text-white">{item.company}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-white/40">{item.role}</p>
            </div>
            <FiArrowUpRight className="hidden text-xl text-slate-300 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent dark:text-white/20 sm:block" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
