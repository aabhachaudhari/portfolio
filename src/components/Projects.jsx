import { useState } from 'react'
import { projects } from '../data/content'
import { Section, Reveal, Tag, TextLink, GithubIcon } from './ui'

function Terminal({ file, lines }) {
  return (
    <div className="rounded-xl overflow-hidden border border-[#2a2e32] bg-[#14171a] text-[#d8d6cf] h-full" role="img" aria-label={`Example session from ${file}`}>
      <div className="flex items-center gap-1.5 px-4 h-9 border-b border-white/10" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-[11px] text-white/40">python {file}</span>
      </div>
      <div className="p-4 sm:p-5 font-mono text-[11.5px] leading-relaxed space-y-1.5">
        {lines.map((l, i) => (
          <p key={i} className={l.who === 'meta' ? 'text-[#5fc2b4]/80 text-[11px]' : ''}>
            {l.who === 'you' && <span className="text-[#5fc2b4]">you › </span>}
            {l.who === 'bot' && <span className="text-white/45">bot › </span>}
            {l.who === 'meta' && <span aria-hidden>  ↳ </span>}
            <span className={l.who === 'you' ? 'text-white' : ''}>{l.text}</span>
          </p>
        ))}
        <p className="text-[#5fc2b4]">you › <span className="inline-block w-2 h-3.5 align-middle bg-[#5fc2b4]/80 animate-pulse" aria-hidden /></p>
      </div>
    </div>
  )
}

function Metrics({ items, big = false }) {
  return (
    <div className={`grid grid-cols-3 divide-x divide-rule ${big ? '' : 'rounded-xl border border-rule bg-paper-2 h-full items-center'}`}>
      {items.map((m) => (
        <div key={m.k} className={big ? 'px-4 first:pl-0' : 'px-4 py-8 sm:px-5'}>
          <div className={`font-serif font-light text-ink ${big ? 'text-3xl' : 'text-3xl sm:text-4xl'}`}>{m.v}</div>
          <div className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-3">{m.k}</div>
        </div>
      ))}
    </div>
  )
}

function Detail({ label, children }) {
  return (
    <div>
      <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-3 mb-1.5">{label}</div>
      <div className="text-sm text-ink-2 leading-relaxed">{children}</div>
    </div>
  )
}

function Features({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((f) => (
        <li key={f} className="flex gap-3 text-sm text-ink-2 leading-relaxed">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />{f}
        </li>
      ))}
    </ul>
  )
}

function Flagship({ p }) {
  const [shot, setShot] = useState(0)
  const s = p.screenshots[shot]
  return (
    <Reveal as="article" className="rounded-3xl border border-rule bg-card overflow-hidden">
      <div className="grid lg:grid-cols-12">
        {/* text */}
        <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{p.kind}</div>
          <h3 className="mt-3 font-serif text-4xl sm:text-5xl font-light tracking-tight text-ink">{p.title}</h3>
          <p className="mt-4 text-ink-2 leading-relaxed">{p.description}</p>
          <div className="mt-7"><Metrics items={p.metrics} big /></div>
          <div className="mt-7 space-y-5">
            <Detail label="Problem">{p.problem}</Detail>
            <Detail label="My contribution">{p.contribution}</Detail>
          </div>
          <div className="mt-auto pt-8 flex flex-wrap gap-x-6 gap-y-3">
            <TextLink href={p.repo}>GitHub repository</TextLink>
            <TextLink href="#research">Read the research</TextLink>
          </div>
        </div>
        {/* visual */}
        <div className="lg:col-span-7 bg-paper-2 border-t lg:border-t-0 lg:border-l border-rule p-5 sm:p-8 flex flex-col">
          <figure>
            <div className="rounded-xl border border-rule bg-white overflow-hidden shadow-[0_24px_48px_-28px_rgba(0,0,0,0.35)]">
              <div className="flex items-center gap-1.5 px-4 h-8 border-b border-black/10 bg-[#f1efea]" aria-hidden>
                <span className="h-2 w-2 rounded-full bg-black/15" /><span className="h-2 w-2 rounded-full bg-black/15" /><span className="h-2 w-2 rounded-full bg-black/15" />
                <span className="ml-3 font-mono text-[10.5px] text-black/45">marketai · {s.caption.toLowerCase()}</span>
              </div>
              <a className="block aspect-[16/9.4]" href={s.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size screenshot: ${s.caption}`}>
                <img key={s.src} src={s.src} alt={s.alt} className="h-full w-full object-cover object-top pop" loading="lazy" decoding="async" />
              </a>
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-ink-3">Screenshots from the working application</span>
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="MarketAI screenshots">
                {p.screenshots.map((x, i) => (
                  <button key={x.src} role="tab" aria-selected={i === shot} onClick={() => setShot(i)}
                    className={`rounded-full px-3 py-1 text-xs border transition-colors ${i === shot ? 'border-accent text-accent bg-accent-soft/50' : 'border-rule text-ink-3 hover:text-ink'}`}>
                    {x.caption}
                  </button>
                ))}
              </div>
            </figcaption>
          </figure>
          <div className="mt-8 grid gap-6 sm:grid-cols-[1.4fr_1fr]">
            <Detail label="Key features"><Features items={p.features} /></Detail>
            <Detail label="Technologies">
              <div className="flex flex-wrap gap-1.5 pt-0.5">{p.stack.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            </Detail>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

function ProjectCard({ p, i }) {
  return (
    <Reveal as="article" delay={(i % 2) * 90} className="group rounded-2xl border border-rule bg-card overflow-hidden flex flex-col hover:border-ink-3/60 transition-colors">
      <div className="bg-paper-2 border-b border-rule p-4 sm:p-5 h-[17.5rem] sm:h-[18.5rem]">
        {p.terminal && <Terminal {...p.terminal} />}
        {p.image && (
          <a href={p.image.src} target="_blank" rel="noopener noreferrer" className="block h-full rounded-xl overflow-hidden border border-rule bg-white" aria-label="Open full-size dashboard screenshot">
            <img src={p.image.src} alt={p.image.alt} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" loading="lazy" decoding="async" />
          </a>
        )}
        {p.metrics && <Metrics items={p.metrics} />}
      </div>
      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">{p.kind}</div>
        <h3 className="mt-2 font-serif text-[1.65rem] leading-tight font-light text-ink">{p.title}</h3>
        <p className="mt-3 text-ink-2 leading-relaxed">{p.description}</p>
        <div className="mt-6 space-y-5">
          <Detail label="Problem">{p.problem}</Detail>
          <Detail label="My contribution">{p.contribution}</Detail>
          <Detail label="Key features"><Features items={p.features} /></Detail>
        </div>
        {p.note && <p className="mt-5 text-sm text-ink border-l-2 border-accent pl-3">{p.note}</p>}
        <div className="mt-6 flex flex-wrap gap-1.5">{p.stack.map((t) => <Tag key={t}>{t}</Tag>)}</div>
        <div className="mt-auto pt-6">
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-ink hover:text-accent">
              <GithubIcon size={16} /> <span className="border-b border-ink/30 hover:border-accent">View repository</span>
            </a>
          )}
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  const [flagship, ...rest] = projects
  return (
    <Section id="projects" num="04" label="Projects" title={<>Things I’ve <span className="italic">designed and built.</span></>} intro="Five projects across machine learning, generative AI, semantic search and business intelligence — each with the problem it tackles, what I did and the tools behind it.">
      <Flagship p={flagship} />
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {rest.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
      </div>
    </Section>
  )
}
