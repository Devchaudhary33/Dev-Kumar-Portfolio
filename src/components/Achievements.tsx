import { motion } from 'framer-motion'
import { FiAward, FiCheck } from 'react-icons/fi'
import { achievements } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

const contributionLevels = [0,1,0,2,1,3,0,1,2,4,2,0,1,1,3,2,4,1,0,2,3,1,4,2,0,1,3,2,1,4,2,0,1,2,3,4,2,1,0,3,2,4,1,2,3,0,1,4,3,2,1,3,4,2,0,1,2,3,1,4,2,1,0,3,4,2,1,3,2,4,0,1,2,3,4,1,2,0,3,2,4,1,3,2]

export function Achievements() {
  return (
    <section className="section-shell">
      <SectionHeading eyebrow="05 / Milestones" title="Progress measured in skills earned and problems solved." />
      <div className="grid gap-5 xl:grid-cols-[.9fr_1.1fr]">
        <div className="glass-card p-7 sm:p-9">
          <FiAward className="text-3xl text-accent" />
          <div className="mt-7 space-y-5">
            {achievements.map((achievement, index) => (
              <motion.div className="flex gap-4" key={achievement} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.08 }} viewport={{ once: true }}>
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent/15 text-xs text-accent"><FiCheck /></span>
                <p className="leading-7 text-slate-600 dark:text-white/55">{achievement}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass-card overflow-hidden p-7 sm:p-9">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Build consistency</p>
              <h3 className="mt-3 text-2xl font-extrabold text-slate-950 dark:text-white">GitHub contribution rhythm</h3>
            </div>
            <span className="font-mono text-xs text-slate-400 dark:text-white/30">Keep shipping</span>
          </div>
          <div className="mt-8 grid grid-flow-col grid-rows-7 gap-1.5 overflow-hidden" aria-label="Decorative GitHub-style contribution grid">
            {contributionLevels.map((level, index) => (
              <motion.span
                className={`aspect-square min-w-2 rounded-[3px] contribution-${level}`}
                key={`${level}-${index}`}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.006 }}
                viewport={{ once: true }}
              />
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-black/5 pt-5 text-xs text-slate-400 dark:border-white/5 dark:text-white/30">
            <span>Learning → building → improving</span>
            <a className="font-semibold text-accent hover:underline" href="https://github.com/Devchaudhary33" target="_blank" rel="noreferrer">View GitHub</a>
          </div>
        </div>
      </div>
    </section>
  )
}
