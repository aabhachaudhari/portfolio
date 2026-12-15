import { useState } from 'react'
import { Copy, Check, Mail, Download, Briefcase, ShieldCheck, Megaphone, HeartHandshake, BadgeCheck, ArrowUpRight, FileText, Medal } from 'lucide-react'
import { experience, involvement, certifications, research, profile } from '../data/content'
import { Section, Reveal, GithubIcon, LinkedinIcon } from './ui'

export function Experience() {
  return (
    <Section id="experience" num="05" title="Experience">
      {experience.map((e) => (
        <Reveal key={e.org} className="rounded-2xl border border-rule bg-card p-6 sm:p-7 grid gap-5 md:grid-cols-[auto_1fr_auto] md:items-center">
          <span className="grid place-items-center h-11 w-11 rounded-xl bg-accent-soft/60 text-accent"><Briefcase size={19} aria-hidden /></span>
          <div>
            <h3 className="text-lg text-ink">{e.role} <span className="text-ink-3">· {e.org}</span></h3>
            <p className="mt-1 text-ink-2 leading-relaxed max-w-2xl">{e.text}</p>
          </div>
          <div className="font-mono text-xs text-ink-3 md:text-right">{e.date}<span className="block">{e.meta}</span></div>
        </Reveal>
      ))}
    </Section>
  )
}

const ICONS = [ShieldCheck, Megaphone, HeartHandshake]

export function Involvement() {
  return (
    <Section id="involvement" num="06" title="Involvement">
      <div className="grid gap-5 md:grid-cols-3">
        {involvement.map((e, i) => {
          const Icon = ICONS[i] || ShieldCheck
          return (
            <Reveal key={e.org} delay={i * 70} className="flex flex-col rounded-2xl border border-rule bg-card p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="grid place-items-center h-9 w-9 rounded-full bg-accent-soft/60 text-accent"><Icon size={17} aria-hidden /></span>
                <span className="font-mono text-[11px] text-ink-3 text-right">{e.date}</span>
              </div>
              <h3 className="mt-4 text-ink">{e.role}</h3>
              <p className="text-sm text-ink-3">{e.org}</p>
              <p className="mt-3 text-sm text-ink-2 leading-relaxed">{e.text}</p>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

export function Research() {
  if (!research.show) return null
  return (
    <Section id="research" num="07" title="Research">
      <Reveal className="rounded-2xl border border-rule bg-card p-6 sm:p-7 grid gap-5 md:grid-cols-[auto_1fr_auto] md:items-center">
        <span className="grid place-items-center h-11 w-11 rounded-xl bg-accent-soft/60 text-accent"><FileText size={19} aria-hidden /></span>
        <div>
          <h3 className="font-serif text-xl text-ink">{research.title}</h3>
          <p className="mt-1 text-ink-2 leading-relaxed max-w-2xl">{research.text}</p>
        </div>
        <a href={research.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-ink hover:text-accent">View research <ArrowUpRight size={15} /></a>
      </Reveal>
    </Section>
  )
}

export function Certifications() {
  return (
    <Section id="certifications" num={research.show ? '08' : '07'} title="Certifications">
      <ul className="grid gap-4 md:grid-cols-2">
        {certifications.map((c, i) => (
          <Reveal
            as="li"
            key={c.name + c.by}
            delay={(i % 2) * 60}
            className={`flex items-center gap-4 rounded-xl border px-5 py-4 ${c.award ? 'border-accent/50 bg-accent-soft/30' : 'border-rule bg-card'}`}
          >
            {c.award
              ? <Medal size={20} className="text-accent shrink-0" aria-hidden />
              : <BadgeCheck size={20} className="text-accent shrink-0" aria-hidden />}
            <div className="flex-1 min-w-0">
              <div className="text-ink">{c.name}</div>
              {c.by && <div className="text-sm text-ink-3">{c.by}</div>}
              {c.award && (
                <span className="sm:hidden mt-2 inline-block rounded-full border border-accent/50 px-2.5 py-1 text-[11px] text-accent">{c.award}</span>
              )}
            </div>
            {c.award && (
              <span className="hidden sm:inline-block shrink-0 rounded-full border border-accent/50 px-2.5 py-1 text-[11px] text-accent">{c.award}</span>
            )}
            {c.year && <span className="font-mono text-xs text-ink-3">{c.year}</span>}
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch (e) {
      const t = document.createElement('textarea')
      t.value = profile.email; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-[#0c0e10] text-[#ecEae4] border-t border-rule" aria-labelledby="contact-title">
      <div className="grid-paper absolute inset-0 pointer-events-none opacity-30" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20 grid gap-10 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <span className="font-mono text-xs text-[#5fc2b4]">{research.show ? '09' : '08'}</span>
          <h2 id="contact-title" className="mt-2 font-serif font-light text-4xl sm:text-5xl tracking-tight">Get in touch.</h2>
          <p className="mt-4 max-w-md text-white/60 leading-relaxed">Open to entry-level roles and internships. Email is the quickest way to reach me.</p>
        </Reveal>

        <Reveal delay={120}>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 rounded-full bg-[#ecEae4] text-[#16181d] pl-5 pr-6 py-3.5 hover:bg-[#5fc2b4] transition-colors break-all">
              <Mail size={18} className="shrink-0" /> {profile.email}
            </a>
            <button onClick={copy} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3.5 text-sm hover:border-white/60 transition-colors" aria-live="polite">
              {copied ? <><Check size={16} /> Copied</> : <><Copy size={16} /> Copy email</>}
            </button>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/70 hover:text-white"><LinkedinIcon /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/70 hover:text-white"><GithubIcon /> GitHub</a>
            <a href={profile.resume} download className="inline-flex items-center gap-2 text-white/70 hover:text-white"><Download size={17} /> Résumé</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#0c0e10] text-white/40 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6 flex flex-wrap justify-between gap-3 font-mono text-[11px]">
        <span>© {new Date().getFullYear()} Aabha Chaudhari</span>
        <a href="#top" className="hover:text-white">Back to top ↑</a>
      </div>
    </footer>
  )
}
