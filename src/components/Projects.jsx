import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/content'
import { Section, Reveal, Tag, GithubIcon } from './ui'

export default function Projects() {
  return (
    <Section id="projects" num="04" title="Projects">
      <div className={`grid gap-5 ${projects.length > 1 ? 'md:grid-cols-2' : ''}`}>
        {projects.map((p, i) => (
          <Reveal as="article" key={p.title} delay={(i % 2) * 80} className="group flex flex-col rounded-2xl border border-rule bg-card p-6 sm:p-7 transition-colors hover:border-accent/40">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-serif text-2xl text-ink">{p.title}</h3>
              <span className="font-mono text-xs text-ink-3 pt-2">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <p className="mt-3 text-ink-2 leading-relaxed flex-1">{p.text}</p>
            <div className="mt-5 pt-4 border-t border-rule flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-ink hover:text-accent" aria-label={`${p.title} on GitHub`}>
                  <GithubIcon size={15} /> GitHub <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
