import { motion } from 'framer-motion'
import { FiArrowDownRight, FiArrowUpRight } from 'react-icons/fi'
import { stats } from '../data/portfolio'

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[720px] items-center overflow-hidden py-24 sm:min-h-[780px]">
      <div className="hero-orb -right-24 top-10 h-72 w-72 bg-accent/25" />
      <div className="hero-orb bottom-0 left-1/3 h-64 w-64 bg-violet-500/10" />

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.15 }} className="relative z-10">
        <p className="section-eyebrow">Hello, I’m Dev —</p>
        <h2 className="mt-5 max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-[-0.06em] text-slate-950 dark:text-white sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
          I build digital products that feel <span className="text-accent">useful.</span>
        </h2>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 dark:text-white/55">
          Full Stack Developer and Computer Science student turning ambitious ideas into clean, dependable web experiences — from interface to database.
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a className="primary-button" href="#projects">View selected work <FiArrowDownRight /></a>
          <a className="secondary-button" href="#contact">Let’s talk <FiArrowUpRight /></a>
        </div>

        <div className="mt-16 grid max-w-2xl grid-cols-3 border-y border-black/10 py-6 dark:border-white/10">
          {stats.map((stat) => (
            <div className="border-r border-black/10 px-3 first:pl-0 last:border-0 dark:border-white/10 sm:px-6" key={stat.label}>
              <p className="text-2xl font-extrabold text-slate-950 dark:text-white sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-white/40 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
