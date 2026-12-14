import { GraduationCap, CodeXml, Brain, Sparkles, Layers, Database, Wrench, ChartColumn, Cloud } from 'lucide-react'
import { about, education, skills, profile } from '../data/content'
import { Section, Reveal } from './ui'

export function About() {
  return (
    <Section id="about" num="01" label="About me" title={<>A builder who likes to <span className="italic text-ink-2">understand why things work.</span></>}>
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7 lg:col-start-4 space-y-5 text-ink-2 leading-relaxed text-[1.05rem]">
          {about.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
        </Reveal>
        <Reveal delay={120} className="lg:col-span-2 grid grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-6 content-start">
          {about.facts.map((f) => (
            <div key={f.k} className="border-t border-rule pt-3">
              <div className="font-serif text-4xl font-light text-ink">{f.v}</div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-3">{f.k}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}

export function Education() {
  const steps = [
    { y: '2023', t: 'Began B.Tech in Computer Science and Engineering', d: education.school },
    { y: 'Now', t: 'Final year · CGPA 7.6 / 10', d: 'Coursework alongside projects in AI, machine learning and BI', now: true },
    { y: '2027', t: 'Expected graduation', d: 'Available for full-time entry-level roles' },
  ]
  return (
    <div className="bg-paper-2 border-y border-rule">
      <Section id="education" num="02" label="Education" title={<>Education.</>}>
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-5">
            <div className="relative rounded-2xl border border-rule bg-card p-7 sm:p-8 overflow-hidden">
              <GraduationCap className="absolute -right-4 -top-4 text-accent/10" size={140} strokeWidth={1} aria-hidden />
              <div className="font-mono text-xs text-accent">{education.date}</div>
              <h3 className="mt-4 font-serif text-[1.75rem] leading-tight text-ink">{education.degree}</h3>
              <p className="mt-3 text-ink-2">{education.school}</p>
              <div className="mt-8 grid grid-cols-2 border-t border-rule pt-5">
                <div>
                  <div className="font-serif text-4xl font-light text-ink">7.6<span className="text-lg text-ink-3"> / 10</span></div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-3">CGPA</div>
                </div>
                <div>
                  <div className="font-serif text-4xl font-light text-ink">2027</div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-3">Graduating</div>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120} as="ol" className="lg:col-span-6 lg:col-start-7 relative">
            <span className="absolute left-[5px] top-2 bottom-2 w-px bg-rule" aria-hidden />
            {steps.map((s) => (
              <li key={s.y} className="relative pl-10 pb-10 last:pb-0">
                <span className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 ${s.now ? 'bg-accent border-accent ring-4 ring-accent/20' : 'bg-paper-2 border-ink-3'}`} aria-hidden />
                <div className={`font-mono text-xs ${s.now ? 'text-accent' : 'text-ink-3'}`}>{s.y}</div>
                <div className="mt-1.5 text-ink font-medium">{s.t}</div>
                <div className="mt-1 text-sm text-ink-2">{s.d}</div>
              </li>
            ))}
          </Reveal>
        </div>
      </Section>
    </div>
  )
}

const ICONS = { code: CodeXml, brain: Brain, sparkles: Sparkles, layers: Layers, database: Database, wrench: Wrench, chart: ChartColumn, cloud: Cloud }

export function Skills() {
  return (
    <Section id="skills" num="03" label="Technical skills" title={<>What I work <span className="italic">with.</span></>} intro="Taken from my résumé and the tools my projects actually use. Foundational knowledge marks areas I have studied but not yet used in a project.">
      <div className="grid gap-px bg-rule border border-rule rounded-2xl overflow-hidden sm:grid-cols-2 lg:grid-cols-4 lg:grid-flow-dense">
        {skills.map((s, i) => {
          const Icon = ICONS[s.icon]
          return (
            <Reveal key={s.group} delay={(i % 4) * 60} className={`bg-card p-6 ${[1, 2, 3, 7].includes(i) ? 'lg:col-span-2' : ''}`}>
              <div className="flex items-center gap-3">
                <span className={`grid place-items-center h-9 w-9 rounded-lg border ${s.muted ? 'border-rule text-ink-3' : 'border-accent/30 bg-accent-soft/50 text-accent'}`}><Icon size={17} aria-hidden /></span>
                <h3 className={`text-sm font-medium ${s.muted ? 'text-ink-3' : 'text-ink'}`}>{s.group}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {s.items.map((it) => (
                  <li key={it} className={`rounded-md px-2.5 py-1 text-[13px] border ${s.muted ? 'border-dashed border-rule text-ink-3' : 'border-rule text-ink-2'}`}>{it}</li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
