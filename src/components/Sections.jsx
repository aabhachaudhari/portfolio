import { useState } from 'react'
import { Copy, Check, Mail, Download } from 'lucide-react'
import { experience, involvement, certifications, profile } from '../data/content'
import { Section, Reveal, GithubIcon, LinkedinIcon } from './ui'

function Entry({ role, org, date, meta, text }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-6">
      <h3 className="text-lg text-ink">{role} <span className="text-ink-3">· {org}</span></h3>
      <div className="font-mono text-xs text-ink-3 sm:text-right sm:pt-1.5 order-first sm:order-none">{date}{meta ? ` · ${meta}` : ''}</div>
      <p className="sm:col-span-2 mt-1.5 text-ink-2 leading-relaxed max-w-2xl">{text}</p>
    </div>
  )
}

export function Experience() {
  return (
    <Section id="experience" num="05" title="Experience">
      <div className="space-y-10">
        {experience.map((e) => <Reveal key={e.org}><Entry {...e} /></Reveal>)}
      </div>
    </Section>
  )
}

export function Involvement() {
  return (
    <Section id="involvement" num="06" title="Involvement">
      <div className="space-y-10">
        {involvement.map((e, i) => <Reveal key={e.org} delay={i * 60}><Entry {...e} /></Reveal>)}
      </div>
    </Section>
  )
}

export function Certifications() {
  return (
    <Section id="certifications" num="07" title="Certifications">
      <ul className="border-t border-rule">
        {certifications.map((c, i) => (
          <Reveal as="li" key={c.name + c.by} delay={i * 40} className="flex items-baseline justify-between gap-4 py-4 border-b border-rule">
            <span className="text-ink">{c.name} <span className="text-ink-3">· {c.by}</span></span>
            <span className="font-mono text-xs text-ink-3 shrink-0">{c.year}</span>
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
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 py-24 sm:py-32">
        <Reveal>
          <span className="font-mono text-xs text-[#5fc2b4]">08</span>
          <h2 id="contact-title" className="mt-2 font-serif font-light text-4xl sm:text-6xl tracking-tight">Get in touch.</h2>
          <p className="mt-5 max-w-md text-white/60 leading-relaxed">Open to entry-level roles and internships. Email is the quickest way to reach me.</p>
        </Reveal>

        <Reveal delay={120} className="mt-10 flex flex-col sm:flex-row sm:items-center gap-3">
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 rounded-full bg-[#ecEae4] text-[#16181d] pl-5 pr-6 py-4 text-base sm:text-lg hover:bg-[#5fc2b4] transition-colors break-all">
            <Mail size={18} className="shrink-0" /> {profile.email}
          </a>
          <button onClick={copy} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-4 text-sm hover:border-white/60 transition-colors" aria-live="polite">
            {copied ? <><Check size={16} /> Copied</> : <><Copy size={16} /> Copy email</>}
          </button>
        </Reveal>

        <Reveal delay={200} className="mt-12 pt-8 border-t border-white/15 flex flex-wrap gap-x-8 gap-y-4 text-sm">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/70 hover:text-white"><LinkedinIcon /> LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/70 hover:text-white"><GithubIcon /> GitHub</a>
          <a href={profile.resume} download className="inline-flex items-center gap-2 text-white/70 hover:text-white"><Download size={17} /> Résumé</a>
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
