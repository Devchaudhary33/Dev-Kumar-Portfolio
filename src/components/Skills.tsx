import { motion } from 'framer-motion'
import { skillGroups } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  return (
    <section id="skills" className="section-shell">
      <SectionHeading eyebrow="02 / Skills" title="A versatile toolkit for building from idea to launch." description="The technology changes. The habit stays the same: learn deeply, build thoughtfully, and keep improving." />
      <div className="grid gap-5 lg:grid-cols-3">
        {skillGroups.map((group, groupIndex) => (
          <motion.article
            className="glass-card p-6"
            key={group.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: groupIndex * 0.08 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="font-mono text-xs text-accent">0{groupIndex + 1}</p>
            <h3 className="mt-3 text-xl font-extrabold text-slate-950 dark:text-white">{group.title}</h3>
            <p className="mt-2 min-h-10 text-sm leading-6 text-slate-500 dark:text-white/40">{group.note}</p>
            <div className="mt-7 space-y-5">
              {group.skills.map(({ name, level, icon: Icon }) => (
                <div key={name}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 font-semibold text-slate-700 dark:text-white/70"><Icon className="text-accent" />{name}</span>
                    <span className="font-mono text-[10px] text-slate-400 dark:text-white/30">{level}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-black/5 dark:bg-white/5">
                    <motion.div className="h-full rounded-full bg-accent" initial={{ width: 0 }} whileInView={{ width: `${level}%` }} transition={{ duration: 1, delay: 0.15 }} viewport={{ once: true }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
