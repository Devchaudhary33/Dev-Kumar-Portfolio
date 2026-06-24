import { FiArrowUp } from 'react-icons/fi'

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1440px] flex-col gap-4 border-t border-black/5 px-5 py-8 text-sm text-slate-500 dark:border-white/5 dark:text-white/35 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
      <p>© {new Date().getFullYear()} Dev Kumar. Designed and built with care.</p>
      <a className="flex items-center gap-2 font-semibold transition hover:text-accent" href="#home">Back to top <FiArrowUp /></a>
    </footer>
  )
}
