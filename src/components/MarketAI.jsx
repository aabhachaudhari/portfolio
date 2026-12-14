import { useState } from 'react'
import { marketai } from '../data/content'
import { Section, Reveal, Tag, TextLink } from './ui'

export default function MarketAI() {
  const [shot, setShot] = useState(0)
  const s = marketai.screenshots[shot]

  return (
    <Section
      id="marketai"
      num="02"
      label="Featured project"
      title={<>MarketAI <span className="text-ink-3">—</span> <span className="italic">{marketai.subtitle.toLowerCase()}.</span></>}
      intro={marketai.summary}
    >
      {/* key facts */}
      <Reveal className="grid grid-cols-2 sm:grid-cols-4 border-y border-rule divide-x divide-rule mb-14">
        {marketai.facts.map((f) => (
          <div key={f.k} className="px-4 sm:px-6 py-6 first:pl-0">
            <div className="font-serif text-3xl sm:text-4xl font-light text-ink">{f.v}</div>
            <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">{f.k}</div>
          </div>
        ))}
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* screenshot viewer */}
        <Reveal className="lg:col-span-8">
          <figure>
            <div className="rounded-xl border border-rule bg-card overflow-hidden shadow-[0_24px_48px_-28px_rgba(0,0,0,0.25)]">
              <div className="flex items-center gap-1.5 px-4 h-9 border-b border-rule bg-paper-2" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-rule" /><span className="h-2.5 w-2.5 rounded-full bg-rule" /><span className="h-2.5 w-2.5 rounded-full bg-rule" />
                <span className="ml-3 font-mono text-[11px] text-ink-3">marketai — {s.caption.split('—')[0].trim().toLowerCase()}</span>
              </div>
              <div className="aspect-[16/9.4] bg-white">
                <a className="block h-full" href={s.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size screenshot: ${s.caption}`}><img key={s.src} src={s.src} alt={s.alt} className="h-full w-full object-cover object-top pop" loading="lazy" decoding="async" /></a>
              </div>
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-ink-2">{s.caption} <span className="text-ink-3">· screenshot from the working app</span></span>
              <div className="flex gap-1.5" role="tablist" aria-label="MarketAI screenshots">
                {marketai.screenshots.map((x, i) => (
                  <button
                    key={x.src}
                    role="tab"
                    aria-selected={i === shot}
                    aria-label={x.caption}
                    onClick={() => setShot(i)}
                    className={`h-2 rounded-full transition-all ${i === shot ? 'w-7 bg-accent' : 'w-2 bg-rule hover:bg-ink-3'}`}
                  />
                ))}
              </div>
            </figcaption>
          </figure>
        </Reveal>

        {/* what the app does */}
        <Reveal delay={100} className="lg:col-span-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3 mb-4">The application</div>
          <ul className="space-y-5">
            {marketai.app.map((a, i) => (
              <li key={a.t} className="grid grid-cols-[2rem_1fr]">
                <span className="font-mono text-xs text-accent pt-0.5">0{i + 1}</span>
                <div>
                  <div className="font-medium text-ink">{a.t}</div>
                  <p className="mt-1 text-sm text-ink-2 leading-relaxed">{a.d}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-1.5">
            {marketai.stack.map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            <TextLink href={marketai.repo}>GitHub repository</TextLink>
            <TextLink href="#research">Research write-up</TextLink>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
