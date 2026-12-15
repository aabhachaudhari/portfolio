import { about, education, skills } from '../data/content'
import { Section, Reveal } from './ui'

export function About() {
  return (
    <Section id="about" num="01" title="About">
      <Reveal as="p" className="font-serif text-xl sm:text-2xl leading-relaxed text-ink-2 max-w-3xl">
        {about}
      </Reveal>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" num="02" title="Education">
      <Reveal className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <div className="font-mono text-xs text-ink-3">{education.years}</div>
          <h3 className="mt-2 font-serif text-2xl text-ink">{education.degree}</h3>
          <p className="mt-1 text-ink-2">{education.school}</p>
        </div>
        <div className="sm:text-right">
          <div className="font-serif text-5xl font-light text-ink">{education.cgpa}<span className="text-xl text-ink-3"> / 10</span></div>
          <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">CGPA</div>
        </div>
      </Reveal>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" num="03" title="Skills">
      <dl className="border-t border-rule">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 40} className="grid gap-2 sm:grid-cols-[11rem_1fr] py-4 border-b border-rule">
            <dt className={`text-sm ${s.muted ? 'text-ink-3' : 'text-ink'}`}>{s.group}</dt>
            <dd className={s.muted ? 'text-ink-3' : 'text-ink-2'}>{s.items.join(' · ')}</dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  )
}
