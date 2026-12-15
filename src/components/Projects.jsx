import { ArrowUpRight, Wallet, BriefcaseBusiness, ChartLine } from 'lucide-react'
import { projects } from '../data/content'
import { Section, Reveal, Tag, GithubIcon } from './ui'

const ICONS = { wallet: Wallet, briefcase: BriefcaseBusiness, chart: ChartLine }

// Status label: completed work is solid teal, work in progress is outlined
function Status({ value }) {
  const done = value === 'Completed'
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] ${done ? 'bg-accent-soft/70 text-accent' : 'border border-rule text-ink-3'}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${done ? 'bg-accent' : 'bg-ink-3'}`} aria-hidden />
      {value}
    </span>
  )
}

export default function Projects() {
  return (
    <Section id="projects" num="04" title="Featured projects">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => {
          const Icon = ICONS[p.icon]
          return (
            <Reveal
              as="article"
              key={p.title}
              delay={i * 80}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-rule bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)]"
            >
              {/* thin accent line that grows on hover */}
              <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" aria-hidden />

              <div className="flex items-start justify-between gap-3">
                <span className="grid place-items-center h-10 w-10 rounded-xl border border-rule bg-paper-2 text-accent transition-colors group-hover:border-accent/40">
                  <Icon size={18} aria-hidden />
                </span>
                <Status value={p.status} />
              </div>

              <h3 className="mt-5 font-serif text-2xl text-ink">{p.title}</h3>
              <p className="text-sm text-ink-3">{p.subtitle}</p>
              <p className="mt-3 text-[15px] text-ink-2 leading-relaxed">{p.text}</p>
              <p className="mt-4 text-xs text-accent/90">{p.focus}</p>

              <div className="mt-auto pt-5">
                <div className="flex flex-wrap gap-1.5">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-rule px-3.5 py-1.5 text-sm text-ink hover:border-accent hover:text-accent transition-colors"
                    aria-label={`${p.title} on GitHub`}
                  >
                    <GithubIcon size={15} /> View code <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
