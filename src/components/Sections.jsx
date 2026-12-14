import { useState } from 'react'
import { Copy, Check, Mail, Download, Briefcase, ShieldCheck, Megaphone, HeartHandshake, BadgeCheck, Trophy, ArrowUpRight } from 'lucide-react'
import { experience, involvement, certifications, achievements, profile } from '../data/content'
import { Section, Reveal, GithubIcon, LinkedinIcon } from './ui'

// ── Professional experience: a timeline ──────────────────────
export function Experience() {
  return (
    <Section id="experience" num="05" label="Experience" title={<>Professional <span className="italic">experience.</span></>}>
      <ol className="relative md:ml-[25%]">
        <span className="absolute left-[5px] top-2 bottom-0 w-px bg-gradient-to-b from-accent/60 to-rule" aria-hidden />
        {experience.map((e) => (
          <Reveal as="li" key={e.org} className="relative pl-10 pb-4">
            <span className="absolute left-0 top-2 h-[11px] w-[11px] rounded-full bg-accent ring-4 ring-accent/20" aria-hidden />
            <div className="font-mono text-xs text-accent">{e.date} · {e.meta}</div>
            <div className="mt-3 rounded-2xl border border-rule bg-card p-6 sm:p-8 max-w-3xl">
              <div className="flex items-start gap-4">
                <span className="hidden sm:grid place-items-center h-11 w-11 shrink-0 rounded-xl border border-rule text-ink-2"><Briefcase size={19} aria-hidden /></span>
                <div>
                  <h3 className="font-serif text-2xl text-ink">{e.role}</h3>
                  <p className="text-ink-2">{e.org}</p>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-ink-2 leading-relaxed"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />{p}</li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {['Python', 'Data cleaning', 'Preprocessing', 'Exploratory data analysis'].map((t) => (
                  <span key={t} className="rounded-md border border-rule px-2.5 py-1 text-xs text-ink-3">{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

// ── Leadership & involvement: compact activity cards ─────────
const ACT_ICONS = { 'OWASP Student Chapter, PCCOE': ShieldCheck, 'Evergreen Mart': Megaphone, 'Prayas NGO': HeartHandshake }
const ACT_TYPE = { 'OWASP Student Chapter, PCCOE': 'Leadership', 'Evergreen Mart': 'Additional experience', 'Prayas NGO': 'Community' }

export function Involvement() {
  return (
    <div className="bg-paper-2 border-y border-rule">
      <Section id="involvement" num="06" label="Involvement" title={<>Leadership, involvement <span className="italic">&amp; activities.</span></>}>
        <div className="grid gap-5 md:grid-cols-3">
          {involvement.map((a, i) => {
            const Icon = ACT_ICONS[a.org]
            return (
              <Reveal key={a.org} delay={i * 80} className="rounded-2xl border border-rule bg-card p-6 flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="grid place-items-center h-10 w-10 rounded-full bg-accent-soft/60 text-accent"><Icon size={18} aria-hidden /></span>
                  <span className="rounded-full border border-rule px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">{ACT_TYPE[a.org]}</span>
                </div>
                <h3 className="mt-6 text-lg font-medium text-ink">{a.role}</h3>
                <p className="text-sm text-ink-2">{a.org}</p>
                <p className="mt-4 text-sm text-ink-2 leading-relaxed flex-1">{a.text}</p>
                <div className="mt-5 pt-4 border-t border-rule font-mono text-xs text-ink-3">{a.date}</div>
              </Reveal>
            )
          })}
        </div>
      </Section>
    </div>
  )
}

// ── Certifications & achievements: credential cards ──────────
export function Certifications() {
  return (
    <Section id="certifications" num="08" label="Certifications" title={<>Certifications <span className="italic">&amp; achievements.</span></>}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal key={c.name + c.by} delay={(i % 3) * 60} className="relative rounded-xl border border-rule bg-card p-5 overflow-hidden">
            <span className="absolute inset-y-0 left-0 w-1 bg-accent/70" aria-hidden />
            <div className="flex items-start justify-between gap-3">
              <BadgeCheck size={20} className="text-accent shrink-0" aria-hidden />
              <span className="font-mono text-xs text-ink-3">{c.year}</span>
            </div>
            <h3 className="mt-4 font-serif text-xl text-ink">{c.name}</h3>
            <p className="mt-1 text-sm text-ink-2">{c.by}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12 grid gap-6 md:grid-cols-12 items-start">
        <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3 pt-1">Achievements</div>
        <ul className="md:col-span-9 divide-y divide-rule border-y border-rule">
          {achievements.map((a) => (
            <li key={a.t}>
              <a href={a.href} className="group flex items-start gap-4 py-5">
                <Trophy size={18} className="mt-0.5 text-accent shrink-0" aria-hidden />
                <span className="flex-1">
                  <span className="block text-ink group-hover:text-accent transition-colors">{a.t}</span>
                  <span className="block mt-1 text-sm text-ink-2">{a.d}</span>
                </span>
                <ArrowUpRight size={16} className="text-ink-3 group-hover:text-accent" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}

// ── Contact ──────────────────────────────────────────────────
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
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-white/45"><span className="text-[#5fc2b4]">§ 09</span> &nbsp;Contact</div>
          <h2 id="contact-title" className="mt-6 font-serif font-light text-4xl sm:text-6xl leading-[1.05] tracking-tight max-w-3xl">
            Let’s build something <span className="italic text-[#5fc2b4]">useful.</span>
          </h2>
          <p className="mt-6 max-w-xl text-white/65 leading-relaxed">
            I’m looking for entry-level roles and internships in AI engineering, Agentic AI, machine learning and business intelligence. Email is the fastest way to reach me.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-12 flex flex-col sm:flex-row sm:items-center gap-3">
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 rounded-full bg-[#ecEae4] text-[#16181d] pl-5 pr-6 py-4 text-base sm:text-lg hover:bg-[#5fc2b4] transition-colors break-all">
            <Mail size={18} className="shrink-0" /> {profile.email}
          </a>
          <button onClick={copy} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-4 text-sm hover:border-white/60 transition-colors" aria-live="polite">
            {copied ? <><Check size={16} /> Copied</> : <><Copy size={16} /> Copy email</>}
          </button>
        </Reveal>

        <Reveal delay={200} className="mt-14 pt-8 border-t border-white/15 flex flex-wrap gap-x-8 gap-y-4 text-sm">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/75 hover:text-white"><LinkedinIcon /> LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/75 hover:text-white"><GithubIcon /> GitHub</a>
          <a href={profile.resume} download className="inline-flex items-center gap-2 text-white/75 hover:text-white"><Download size={17} /> Résumé (PDF)</a>
          <span className="text-white/45">{profile.location}</span>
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
