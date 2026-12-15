import { ArrowDown, Download, Mail } from 'lucide-react'
import { profile } from '../data/content'
import { GithubIcon, LinkedinIcon } from './ui'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden min-h-[88vh] flex items-center" aria-label="Introduction">
      <div className="grid-paper absolute inset-0 pointer-events-none" aria-hidden />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 pt-32 pb-20">
        <h1 className="pop font-serif font-light text-[3.6rem] leading-[0.95] sm:text-8xl lg:text-[7rem] tracking-[-0.03em] text-ink" style={{ animationDelay: '80ms' }}>
          Aabha<br />Chaudhari
        </h1>
        <p className="pop mt-10 font-serif text-2xl sm:text-3xl leading-snug text-ink max-w-2xl" style={{ animationDelay: '200ms' }}>
          {profile.headline}
        </p>
        <p className="pop mt-5 text-ink-2 leading-relaxed max-w-xl" style={{ animationDelay: '300ms' }}>
          {profile.intro}
        </p>

        <div className="pop mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: '400ms' }}>
          <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-ink text-paper px-5 py-3 text-sm font-medium hover:bg-accent transition-colors">
            View projects <ArrowDown size={15} />
          </a>
          <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-3 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors">
            Download résumé <Download size={15} />
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-ink-2 hover:text-accent transition-colors">
            Contact <Mail size={15} />
          </a>
        </div>

        <div className="pop mt-8 flex items-center gap-5 text-ink-3" style={{ animationDelay: '480ms' }}>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-ink"><GithubIcon size={17} /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-ink"><LinkedinIcon size={17} /> LinkedIn</a>
        </div>
      </div>
    </section>
  )
}
