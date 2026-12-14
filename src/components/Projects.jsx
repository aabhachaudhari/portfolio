import { projects } from '../data/content'
import { Section, Reveal, Tag, TextLink } from './ui'

function Terminal({ lines, title }) {
  return (
    <div className="rounded-xl overflow-hidden border border-[#2a2e32] bg-[#14171a] text-[#d8d6cf] shadow-[0_24px_48px_-28px_rgba(0,0,0,0.4)]" role="img" aria-label={`Example session from ${title}`}>
      <div className="flex items-center gap-1.5 px-4 h-9 border-b border-white/10" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-[11px] text-white/40">python {title.includes('Multimodal') ? 'app.py' : 'chatbot.py'}</span>
      </div>
      <div className="p-5 font-mono text-[12.5px] leading-relaxed space-y-2 min-h-[14rem]">
        {lines.map((l, i) => (
          <p key={i} className={l.who === 'meta' ? 'text-[#5fc2b4]/80 text-[11.5px]' : ''}>
            {l.who === 'you' && <span className="text-[#5fc2b4]">you › </span>}
            {l.who === 'bot' && <span className="text-white/45">bot › </span>}
            {l.who === 'meta' && <span aria-hidden>  ↳ </span>}
            <span className={l.who === 'you' ? 'text-white' : ''}>{l.text}</span>
          </p>
        ))}
        <p className="text-[#5fc2b4]">you › <span className="inline-block w-2 h-4 align-middle bg-[#5fc2b4]/80 animate-pulse" aria-hidden /></p>
      </div>
    </div>
  )
}

function MetricCard() {
  const m = [
    { v: '1,338', k: 'records' },
    { v: '0.5611', k: 'R² · ElasticNet expense regression' },
    { v: '89.58%', k: 'accuracy · Random Forest risk classifier' },
  ]
  return (
    <div className="rounded-xl border border-rule bg-card p-6 sm:p-8 grid gap-6">
      {m.map((x) => (
        <div key={x.k} className="border-b border-rule last:border-0 pb-5 last:pb-0">
          <div className="font-serif text-4xl font-light text-ink">{x.v}</div>
          <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-3">{x.k}</div>
        </div>
      ))}
    </div>
  )
}

export default function Projects() {
  return (
    <Section id="projects" num="04" label="Projects" title={<>Other things <span className="italic">I’ve built.</span></>}>
      <div className="space-y-20 sm:space-y-28">
        {projects.map((p, i) => (
          <article key={p.title} className="grid gap-8 lg:gap-14 lg:grid-cols-12 items-start">
            <Reveal className={`lg:col-span-5 ${i % 2 ? 'lg:order-2' : ''}`}>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
                <span className="text-accent">P.{String(i + 1).padStart(2, '0')}</span> &nbsp;{p.kind}
              </div>
              <h3 className="mt-3 font-serif text-3xl font-light tracking-tight text-ink">{p.title}</h3>
              <p className="mt-4 text-ink-2 leading-relaxed">{p.summary}</p>
              <ul className="mt-5 space-y-2.5">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-sm text-ink-2 leading-relaxed">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />{pt}
                  </li>
                ))}
              </ul>
              {p.metric && <p className="mt-5 text-sm text-ink border-l-2 border-accent pl-3">{p.metric}</p>}
              <div className="mt-6 flex flex-wrap gap-1.5">{p.stack.map((t) => <Tag key={t}>{t}</Tag>)}</div>
              {p.repo && <div className="mt-6"><TextLink href={p.repo}>View on GitHub</TextLink></div>}
            </Reveal>
            <Reveal delay={100} className={`lg:col-span-7 ${i % 2 ? 'lg:order-1' : ''}`}>
              {p.terminal && <Terminal lines={p.terminal} title={p.title} />}
              {p.image && (
                <figure>
                  <div className="rounded-xl overflow-hidden border border-rule bg-white shadow-[0_24px_48px_-28px_rgba(0,0,0,0.25)]">
                    <a href={p.image.src} target="_blank" rel="noopener noreferrer" aria-label="Open full-size dashboard screenshot"><img src={p.image.src} alt={p.image.alt} className="w-full h-auto" loading="lazy" decoding="async" width="1124" height="635" /></a>
                  </div>
                  <figcaption className="mt-3 text-sm text-ink-3">Dashboard built on sample data created for practice.</figcaption>
                </figure>
              )}
              {!p.terminal && !p.image && <MetricCard />}
            </Reveal>
          </article>
        ))}
      </div>
    </Section>
  )
}
