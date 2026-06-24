import { motion } from 'framer-motion'
import { About } from './components/About'
import { Achievements } from './components/Achievements'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProfileCard } from './components/ProfileCard'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { useTheme } from './hooks/useTheme'

export function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="min-h-screen">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main className="mx-auto max-w-[1440px] px-5 pt-24 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[310px_minmax(0,1fr)] xl:gap-12">
          <div className="lg:pt-8"><ProfileCard /></div>
          <div className="min-w-0">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Achievements />
            <Contact />
          </div>
        </div>
      </main>
      <Footer />
    </motion.div>
  )
}
