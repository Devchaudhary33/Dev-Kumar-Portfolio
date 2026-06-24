import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { navItems } from '../data/portfolio'
import { ThemeToggle } from './ThemeToggle'

interface HeaderProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-stone-50/75 backdrop-blur-xl dark:border-white/5 dark:bg-ink/70">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="#home" className="flex items-center gap-3" aria-label="Dev Kumar home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent font-extrabold text-ink">DK</span>
          <span className="hidden font-bold text-slate-950 dark:text-white sm:block">Dev Kumar</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a className="nav-link" href={item.href} key={item.href}>{item.label}</a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button className="icon-button lg:hidden" type="button" onClick={() => setIsOpen((value) => !value)} aria-label="Toggle navigation" aria-expanded={isOpen}>
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-black/5 bg-stone-50/95 dark:border-white/5 dark:bg-ink/95 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col px-5 py-4">
              {navItems.map((item) => (
                <a className="border-b border-black/5 py-4 font-semibold dark:border-white/5" href={item.href} key={item.href} onClick={() => setIsOpen(false)}>
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
