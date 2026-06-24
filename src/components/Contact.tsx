import { FormEvent, useState } from 'react'
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiSend } from 'react-icons/fi'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '')
    const email = String(form.get('email') ?? '')
    const message = String(form.get('message') ?? '')
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`)
    window.location.href = `mailto:Devchaudhary339917@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="section-shell pb-10">
      <SectionHeading eyebrow="06 / Contact" title="Have an opportunity or an interesting idea? Let’s talk." />
      <div className="grid gap-5 xl:grid-cols-[.8fr_1.2fr]">
        <div className="rounded-[2rem] bg-accent p-7 text-ink sm:p-9">
          <p className="font-mono text-xs uppercase tracking-[0.18em]">Open to work</p>
          <h3 className="mt-5 text-3xl font-extrabold tracking-tight">Let’s build something worth using.</h3>
          <p className="mt-4 leading-7 text-black/65">I’m currently interested in internships, entry-level roles, freelance projects, and collaborations where I can learn fast and contribute meaningfully.</p>
          <a className="mt-8 flex items-center justify-between border-t border-black/20 py-5 font-bold" href="mailto:Devchaudhary339917@gmail.com">
            Send an email <FiArrowUpRight />
          </a>
          <div className="mt-5 flex gap-3">
            <a className="contact-social" href="https://github.com/Devchaudhary33" target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
            <a className="contact-social" href="https://www.linkedin.com/in/dev-kumar-93bbba372" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            <a className="contact-social" href="mailto:Devchaudhary339917@gmail.com" aria-label="Email"><FiMail /></a>
          </div>
        </div>

        <form className="glass-card p-7 sm:p-9" onSubmit={handleSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="form-label">Your name<input className="form-input" name="name" type="text" placeholder="Jane Smith" required /></label>
            <label className="form-label">Email address<input className="form-input" name="email" type="email" placeholder="jane@company.com" required /></label>
          </div>
          <label className="form-label mt-5">Your message<textarea className="form-input min-h-36 resize-y" name="message" placeholder="Tell me a little about the opportunity or project..." required /></label>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-400 dark:text-white/30">{sent ? 'Your email app should now be open.' : 'This form opens your default email application.'}</p>
            <button className="primary-button" type="submit">Send message <FiSend /></button>
          </div>
        </form>
      </div>
    </section>
  )
}
