import { about, profile } from '../data/content'
import { Section, Reveal } from './ui'

export default function About() {
  return (
    <Section id="about" num="01" label="About" title={<>Retrieval, language models and machine learning — <span className="italic text-ink-2">with the evidence attached.</span></>}>
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3" />
        <Reveal className="md:col-span-6 space-y-5 text-ink-2 leading-relaxed text-[1.05rem]">
          {about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
        </Reveal>
        <Reveal delay={120} className="md:col-span-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3 mb-3">Looking for</div>
          <ul className="space-y-2">
            {profile.targets.map((t) => (
              <li key={t} className="flex items-center gap-3 text-ink">
                <span className="h-px w-4 bg-accent" aria-hidden /> {t}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-3">Entry-level roles and internships · {profile.location}</p>
        </Reveal>
      </div>
    </Section>
  )
}
