import { motion } from 'framer-motion'
import { FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi'

export function ProfileCard() {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      className="glass-card overflow-hidden p-3 lg:sticky lg:top-28"
    >
      <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.4rem] bg-panel">
        <img className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]" src="/dev-profile.png" alt="Dev Kumar profile portrait" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent p-5 pt-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/75 backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Available for opportunities
          </span>
        </div>
      </div>

      <div className="px-3 pb-3 pt-6">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white">Dev Kumar</h1>
        <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-white/55">Full Stack Developer · B.Tech CSE Student</p>

        <div className="my-5 h-px bg-black/5 dark:bg-white/10" />
        <div className="space-y-3 text-sm">
          <a className="profile-line" href="mailto:Devchaudhary339917@gmail.com"><FiMail /> <span className="truncate">Devchaudhary339917@gmail.com</span></a>
          <span className="profile-line"><FiMapPin /> Roorkee, India</span>
        </div>

        <div className="mt-6 flex gap-2">
          <a className="icon-button flex-1" href="https://github.com/Devchaudhary33" target="_blank" rel="noreferrer" aria-label="GitHub profile"><FiGithub /></a>
          <a className="icon-button flex-1" href="https://www.linkedin.com/in/dev-kumar-93bbba372" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><FiLinkedin /></a>
          <a className="icon-button flex-1" href="mailto:Devchaudhary339917@gmail.com" aria-label="Email Dev Kumar"><FiMail /></a>
        </div>

        <a className="primary-button mt-3 w-full" href="/Dev_Kumar_Resume.pdf" download>
          <FiDownload /> Download resume
        </a>
      </div>
    </motion.aside>
  )
}
