import { ArrowDown, Download, Mail } from 'lucide-react'
import { profile } from '../data/content'
import { GithubIcon, LinkedinIcon } from './ui'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden" aria-label="Introduction">
      <div className="grid-paper absolute inset-0 pointer-events-none" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-32 sm:pt-40 pb-20 sm:pb-28 grid gap-14 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7">
          <p className="pop font-mono text-xs uppercase tracking-[0.2em] text-ink-3" style={{ animationDelay: '50ms' }}>
            {profile.kicker}
          </p>
          <h1 className="pop mt-6 font-serif font-light text-[3.4rem] leading-[0.95] sm:text-7xl lg:text-[5.6rem] tracking-[-0.03em] text-ink" style={{ animationDelay: '120ms' }}>
            Aabha<br />Chaudhari
          </h1>
          <p className="pop mt-8 font-serif text-2xl sm:text-[1.75rem] leading-snug text-ink max-w-xl" style={{ animationDelay: '220ms' }}>
            {profile.headline[0]} <em className="text-accent">{profile.headline[1]}</em>
          </p>
          <p className="pop mt-6 text-ink-2 leading-relaxed max-w-xl" style={{ animationDelay: '320ms' }}>
            {profile.intro}
          </p>

          <ul className="pop mt-6 flex flex-wrap gap-2" style={{ animationDelay: '380ms' }} aria-label="Interests">
            {profile.interests.map((t) => (
              <li key={t} className="rounded-full border border-rule px-3 py-1 text-xs text-ink-2">{t}</li>
            ))}
          </ul>

          <div className="pop mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '440ms' }}>
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-ink text-paper px-5 py-3 text-sm font-medium hover:bg-accent transition-colors">
              View my projects <ArrowDown size={15} />
            </a>
            <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-3 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors">
              Download résumé <Download size={15} />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-ink-2 hover:text-accent transition-colors">
              Contact me <Mail size={15} />
            </a>
          </div>

          <div className="pop mt-8 flex items-center gap-5 text-ink-2" style={{ animationDelay: '500ms' }}>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-ink"><GithubIcon /> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-ink"><LinkedinIcon /> LinkedIn</a>
          </div>
        </div>

        <dl className="lg:col-span-4 lg:col-start-9 lg:mt-24 pop border-t border-rule" style={{ animationDelay: '400ms' }}>
          {profile.glance.map((g) => (
            <div key={g.k} className="py-4 border-b border-rule">
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">{g.k}</dt>
              <dd className="mt-1 text-ink">
                {g.href ? <a href={g.href} className="hover:text-accent underline decoration-rule underline-offset-4">{g.v}</a> : g.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
