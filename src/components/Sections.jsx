import { useState } from 'react'
import { Copy, Check, Mail, Download } from 'lucide-react'
import { skills, experience, involvement, education, certifications, profile } from '../data/content'
import { Section, Reveal, GithubIcon, LinkedinIcon } from './ui'

export function Skills() {
  return (
    <Section id="skills" num="05" label="Skills" title={<>Tools I have <span className="italic">actually used.</span></>} intro="Taken from my résumé and grouped by what I use them for. Items under foundational knowledge are areas I have studied but not yet used in a project.">
      <div className="border-t border-rule">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 40} className="grid gap-3 md:grid-cols-12 py-5 border-b border-rule">
            <div className={`md:col-span-3 text-sm font-medium ${s.muted ? 'text-ink-3' : 'text-ink'}`}>{s.group}</div>
            <div className="md:col-span-9 flex flex-wrap gap-x-5 gap-y-2">
              {s.items.map((it) => (
                <span key={it} className={`text-[0.95rem] ${s.muted ? 'text-ink-3' : 'text-ink-2'}`}>{it}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Entry({ org, role, date, meta, children }) {
  return (
    <div className="grid gap-2 sm:grid-cols-[1fr_auto] sm:gap-6">
      <div>
        <h4 className="font-medium text-ink">{role} <span className="text-ink-3 font-normal">· {org}</span></h4>
        {meta && <div className="text-xs text-ink-3 mt-0.5">{meta}</div>}
      </div>
      <div className="font-mono text-xs text-ink-3 sm:text-right sm:pt-1 order-first sm:order-none">{date}</div>
      <div className="sm:col-span-2 mt-1">{children}</div>
    </div>
  )
}

export function Experience() {
  return (
    <Section id="experience" num="06" label="Experience" title={<>Experience <span className="italic">&amp; involvement.</span></>}>
      <div className="grid gap-14 lg:grid-cols-2">
        <Reveal>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent mb-6 pb-3 border-b border-rule">Professional experience</h3>
          {experience.map((e) => (
            <Entry key={e.org} {...e}>
              <ul className="space-y-2">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm text-ink-2 leading-relaxed"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />{p}</li>
                ))}
              </ul>
            </Entry>
          ))}
        </Reveal>
        <Reveal delay={100}>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3 mb-6 pb-3 border-b border-rule">Leadership, involvement &amp; additional experience</h3>
          <div className="space-y-8">
            {involvement.map((e) => (
              <Entry key={e.org} {...e}>
                <p className="text-sm text-ink-2 leading-relaxed">{e.text}</p>
              </Entry>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" num="07" label="Education" title={<>Education <span className="italic">&amp; certifications.</span></>}>
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <div className="rounded-2xl border border-rule bg-card p-7">
            <div className="font-mono text-xs text-ink-3">{education.date}</div>
            <h3 className="mt-3 font-serif text-2xl text-ink leading-snug">{education.degree}</h3>
            <p className="mt-2 text-ink-2">{education.school}</p>
            <div className="mt-6 inline-flex items-baseline gap-2 border-t border-rule pt-4 w-full">
              <span className="font-serif text-3xl font-light text-ink">7.6</span>
              <span className="font-mono text-xs text-ink-3">/ 10 CGPA</span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-6">
          <ul className="divide-y divide-rule border-y border-rule">
            {certifications.map((c) => (
              <li key={c.name + c.by} className="flex items-baseline justify-between gap-4 py-4">
                <span className="text-ink">{c.name} <span className="text-ink-3">· {c.by}</span></span>
                <span className="font-mono text-xs text-ink-3 shrink-0">{c.year}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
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
    <section id="contact" className="bg-ink text-paper" aria-labelledby="contact-title">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-24 sm:py-32">
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-paper/50"><span className="text-[#5fc2b4] dark:text-[#0f6b63]">§ 08</span> &nbsp;Contact</div>
          <h2 id="contact-title" className="mt-6 font-serif font-light text-4xl sm:text-6xl leading-[1.05] tracking-tight max-w-3xl">
            Hiring for AI, ML or BI roles? <span className="italic text-paper/60">Let’s talk.</span>
          </h2>
          <p className="mt-6 max-w-xl text-paper/65 leading-relaxed">
            I’m looking for entry-level roles and internships in AI engineering, Agentic AI, machine learning and business intelligence. Email is the fastest way to reach me.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-12 flex flex-col sm:flex-row sm:items-center gap-3">
          <a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-3 rounded-full bg-paper text-ink pl-5 pr-6 py-4 text-base sm:text-lg hover:bg-accent hover:text-paper transition-colors break-all">
            <Mail size={18} className="shrink-0" /> {profile.email}
          </a>
          <button onClick={copy} className="inline-flex items-center justify-center gap-2 rounded-full border border-paper/25 px-5 py-4 text-sm hover:border-paper/60 transition-colors" aria-live="polite">
            {copied ? <><Check size={16} /> Copied</> : <><Copy size={16} /> Copy email</>}
          </button>
        </Reveal>

        <Reveal delay={200} className="mt-14 pt-8 border-t border-paper/15 flex flex-wrap gap-x-8 gap-y-4 text-sm">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-paper/75 hover:text-paper"><LinkedinIcon /> LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-paper/75 hover:text-paper"><GithubIcon /> GitHub</a>
          <a href={profile.resume} download className="inline-flex items-center gap-2 text-paper/75 hover:text-paper"><Download size={17} /> Résumé (PDF)</a>
          <span className="text-paper/45">{profile.location}</span>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink text-paper/40 border-t border-paper/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6 flex flex-wrap justify-between gap-3 font-mono text-[11px]">
        <span>© {new Date().getFullYear()} Aabha Chaudhari</span>
        <span>Built with React, Vite &amp; Tailwind CSS</span>
      </div>
    </footer>
  )
}
