import { ArrowDown, Download, Mail } from 'lucide-react'
import { profile, highlights } from '../data/content'
import { GithubIcon, LinkedinIcon } from './ui'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden" aria-label="Introduction">
      <div className="grid-paper absolute inset-0 pointer-events-none" aria-hidden />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 pt-28 sm:pt-36 pb-16 sm:pb-24 grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
        <h1 className="pop font-serif font-light text-[3.4rem] leading-[0.95] sm:text-7xl lg:text-[6rem] tracking-[-0.03em] text-ink" style={{ animationDelay: '80ms' }}>
          Aabha<br />Chaudhari
        </h1>
        <p className="pop mt-8 font-serif text-2xl sm:text-[1.75rem] leading-snug text-ink max-w-xl" style={{ animationDelay: '200ms' }}>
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

        <aside className="pop lg:col-span-5 lg:col-start-8" style={{ animationDelay: '360ms' }} aria-label="Highlights">
          <div className="rounded-2xl border border-rule bg-card/70 backdrop-blur-sm p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs text-ink-3">
              <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_0_4px_var(--accent-soft)]" aria-hidden />
              Available for opportunities
            </div>
            <dl className="mt-5 divide-y divide-rule">
              {highlights.map((h) => (
                <div key={h.k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5">
                  <dt className="text-sm text-ink-3">{h.k}</dt>
                  <dd className="text-sm text-ink">
                    {h.href ? <a href={h.href} className="hover:text-accent underline decoration-rule underline-offset-4">{h.v}</a> : h.v}
                    {h.sub && <span className="block text-ink-3">{h.sub}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </section>
  )
}
