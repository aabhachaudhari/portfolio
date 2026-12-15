import { GraduationCap } from 'lucide-react'
import { about, education, skills } from '../data/content'
import { Section, Band, Reveal } from './ui'

// About and Education share one row on desktop
export function AboutEducation() {
  return (
    <Band className="grid gap-12 lg:grid-cols-12">
      <Section id="about" num="01" title="About" bare className="lg:col-span-7">
        <Reveal as="p" className="font-serif text-xl leading-relaxed text-ink-2 max-w-2xl">{about}</Reveal>
      </Section>
      <Section id="education" num="02" title="Education" bare className="lg:col-span-5">
        <Reveal className="rounded-2xl border border-rule bg-card p-6">
          <div className="flex items-start gap-4">
            <span className="grid place-items-center h-10 w-10 shrink-0 rounded-xl bg-accent-soft/60 text-accent"><GraduationCap size={19} aria-hidden /></span>
            <div className="min-w-0">
              <h3 className="font-serif text-xl leading-snug text-ink">{education.degree}</h3>
              <p className="mt-1 text-sm text-ink-2">{education.school}</p>
            </div>
          </div>
          <div className="mt-5 pt-4 border-t border-rule grid grid-cols-2 gap-4">
            <div>
              <div className="font-serif text-3xl font-light text-ink">{education.cgpa}<span className="text-base text-ink-3"> / 10</span></div>
              <div className="mt-0.5 text-xs text-ink-3">CGPA</div>
            </div>
            <div>
              <div className="font-serif text-3xl font-light text-ink">2027</div>
              <div className="mt-0.5 text-xs text-ink-3">Graduating · {education.years}</div>
            </div>
          </div>
        </Reveal>
      </Section>
    </Band>
  )
}

export function Skills() {
  return (
    <Section id="skills" num="03" title="Skills">
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={(i % 4) * 50}>
            <h3 className={`text-sm mb-3 ${s.muted ? 'text-ink-3' : 'text-ink'}`}>{s.group}</h3>
            <ul className="flex flex-wrap gap-1.5">
              {s.items.map((it) => (
                <li key={it} className={`rounded-md border px-2.5 py-1 text-[13px] ${s.muted ? 'border-dashed border-rule text-ink-3' : 'border-rule text-ink-2'}`}>{it}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
