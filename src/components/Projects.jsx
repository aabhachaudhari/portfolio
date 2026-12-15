import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/content'
import { Section, Reveal } from './ui'

export default function Projects() {
  return (
    <Section id="projects" num="04" title="Projects">
      <ol className="border-t border-rule">
        {projects.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 60} className="py-8 border-b border-rule">
            <div className="flex items-baseline justify-between gap-6">
              <h3 className="font-serif text-2xl sm:text-[1.75rem] text-ink">{p.title}</h3>
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="group shrink-0 inline-flex items-center gap-1 text-sm text-ink-3 hover:text-accent" aria-label={`${p.title} on GitHub`}>
                  GitHub <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
            </div>
            <p className="mt-3 text-ink-2 leading-relaxed max-w-2xl">{p.text}</p>
            <p className="mt-4 font-mono text-xs text-ink-3">{p.tech}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
