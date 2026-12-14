import { useState } from 'react'
import { FileText } from 'lucide-react'
import { research } from '../data/content'
import { Section, Reveal, TextLink } from './ui'

const METRICS = {
  ba: { label: 'Balanced accuracy', min: 0.45, max: 0.7, ref: 0.5, refLabel: 'chance' },
  auc: { label: 'ROC-AUC', min: 0.45, max: 0.7, ref: 0.5, refLabel: 'chance' },
  f1: { label: 'F1 (positive class)', min: 0.6, max: 0.95, ref: 0.934, refLabel: 'majority rule' },
}

function FigLabel({ n, children }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
      <span className="text-accent">Fig. {n}</span> — {children}
    </div>
  )
}

function ModelChart() {
  const [metric, setMetric] = useState('ba')
  const M = METRICS[metric]
  const pos = (v) => `${((Math.max(M.min, Math.min(M.max, v)) - M.min) / (M.max - M.min)) * 100}%`
  const rows = research.models.filter((r) => !r.base)
  const best = Math.max(...rows.map((r) => r[metric]))

  return (
    <figure className="rounded-2xl border border-rule bg-card p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <FigLabel n="1">Seven classifiers, untouched test set (n = 1,600)</FigLabel>
        <div className="inline-flex rounded-full border border-rule p-0.5 text-xs" role="tablist" aria-label="Metric">
          {Object.entries(METRICS).map(([k, v]) => (
            <button
              key={k}
              role="tab"
              aria-selected={metric === k}
              onClick={() => setMetric(k)}
              className={`px-3 py-1.5 rounded-full transition-colors ${metric === k ? 'bg-ink text-paper' : 'text-ink-2 hover:text-ink'}`}
            >
              {v.label.split(' (')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 space-y-3.5">
        {rows.map((r) => (
          <div key={r.m} className="grid grid-cols-[8.5rem_1fr_3rem] sm:grid-cols-[11rem_1fr_3.5rem] items-center gap-3">
            <span className={`text-sm ${r.sel ? 'text-ink font-medium' : 'text-ink-2'}`}>
              {r.m}{r.sel && <span className="ml-1.5 font-mono text-[10px] text-accent align-middle">selected</span>}
            </span>
            <div className="relative h-6">
              <div className="absolute inset-y-[11px] left-0 right-0 bg-rule/60 rounded" />
              <div className="absolute top-0 bottom-0 w-px bg-ink-3/60 border-l border-dashed border-ink-3" style={{ left: pos(M.ref) }} aria-hidden />
              <div
                className={`absolute top-[5px] h-3.5 w-3.5 -ml-[7px] rounded-full transition-all duration-500 ${r[metric] === best ? 'bg-accent' : 'bg-ink'}`}
                style={{ left: pos(r[metric]) }}
              />
            </div>
            <span className="font-mono text-sm text-ink text-right tabular-nums">{r[metric].toFixed(3)}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-[8.5rem_1fr_3rem] sm:grid-cols-[11rem_1fr_3.5rem] gap-3">
        <span />
        <div className="relative h-5 font-mono text-[10px] text-ink-3">
          <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: pos(M.ref) }}>┆ {M.refLabel} {M.ref}</span>
        </div>
      </div>
      <figcaption className="mt-4 pt-4 border-t border-rule text-sm text-ink-2 leading-relaxed">
        {research.modelsNote} The leading five models overlap within their 95% bootstrap intervals.
      </figcaption>
    </figure>
  )
}

function ShapChart() {
  const max = 0.08
  return (
    <Reveal as="figure" className="rounded-2xl border border-rule bg-card p-5 sm:p-7 h-full">
      <FigLabel n="2">What drives the prediction</FigLabel>
      <div className="mt-5 flex flex-wrap gap-5 text-xs text-ink-2">
        <span className="inline-flex items-center gap-2"><span className="h-2.5 w-5 rounded-sm bg-accent" /> mean |SHAP|</span>
        <span className="inline-flex items-center gap-2"><span className="h-2.5 w-5 rounded-sm border border-ink-2 bg-[repeating-linear-gradient(45deg,var(--ink-3)_0_1px,transparent_1px_4px)]" /> permutation importance (Δ ROC-AUC)</span>
      </div>
      <div className="mt-6 space-y-5">
        {research.shap.map((r, i) => (
          <div key={r.f}>
            <div className="flex justify-between text-sm"><span className="text-ink">{r.f}</span><span className="font-mono text-xs text-ink-3">{r.s.toFixed(3)} · {r.p.toFixed(3)}</span></div>
            <div className="mt-1.5 space-y-1">
              <div className="h-2.5 rounded-sm bg-accent bar" style={{ width: `${(r.s / max) * 100}%`, transitionDelay: `${i * 90}ms` }} />
              <div className="h-2.5 rounded-sm border border-ink-2/70 bar bg-[repeating-linear-gradient(45deg,var(--ink-3)_0_1px,transparent_1px_4px)]" style={{ width: `${(r.p / max) * 100}%`, transitionDelay: `${i * 90 + 60}ms` }} />
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-6 pt-4 border-t border-rule text-sm text-ink-2 leading-relaxed">
        SHAP on 500 test records, permutation importance over 30 shuffles. {research.shapRest}
      </figcaption>
    </Reveal>
  )
}

function ScenarioChart() {
  return (
    <Reveal as="figure" delay={100} className="rounded-2xl border border-rule bg-card p-5 sm:p-7 h-full">
      <FigLabel n="3">What-if: six planned campaigns, ranked</FigLabel>
      <table className="mt-6 w-full text-sm">
        <caption className="sr-only">Predicted conversion probability for six planned campaign configurations</caption>
        <thead>
          <tr className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-3 text-left">
            <th className="pb-3 font-normal">Channel · type</th>
            <th className="pb-3 font-normal">Spend</th>
            <th className="pb-3 font-normal w-[42%]">Model estimate</th>
          </tr>
        </thead>
        <tbody>
          {research.scenarios.map((r, i) => (
            <tr key={i} className="border-t border-rule/70">
              <td className="py-3 pr-2">
                <div className="text-ink">{r.ch}</div>
                <div className={`text-xs ${r.ty === 'Conversion' ? 'text-accent' : 'text-ink-3'}`}>{r.ty}</div>
              </td>
              <td className="py-3 font-mono text-xs text-ink-2">{r.sp}</td>
              <td className="py-3">
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 rounded-full bg-rule/60 overflow-hidden">
                    <div className={`h-full rounded-full bar ${r.ty === 'Conversion' ? 'bg-accent' : 'bg-ink-3'}`} style={{ width: `${r.p * 100}%`, transitionDelay: `${i * 80}ms` }} />
                  </div>
                  <span className="font-mono text-xs text-ink tabular-nums w-10 text-right">{r.p.toFixed(3)}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="mt-5 pt-4 border-t border-rule text-sm text-ink-2 leading-relaxed">
        Scored by the deployed pipeline, other inputs at baseline; probabilities on the balanced-training scale. Campaign type separates the options far more than channel does. These are model estimates, not causal effects.
      </figcaption>
    </Reveal>
  )
}

export default function Research() {
  return (
    <div className="bg-paper-2 border-y border-rule">
      <Section
        id="research"
        num="07"
        label="Research"
        title={<>Research &amp; technical <span className="italic">publications.</span></>}
        intro="Independent research that grew out of my MarketAI project: can a campaign’s conversion be predicted before it launches — and explained?"
      >
        {/* paper header */}
        <Reveal className="grid gap-8 md:grid-cols-12 mb-16">
          <div className="md:col-span-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-soft/60 px-3 py-1.5 font-mono text-[11px] text-accent">
              <FileText size={13} /> Research paper
            </div>
          </div>
          <div className="md:col-span-9 border-l-2 border-accent pl-6">
            <p className="font-serif text-xl sm:text-2xl leading-snug text-ink">{research.title}</p>
            <p className="mt-3 font-mono text-xs text-ink-3">Aabha Chaudhari · {research.status}</p>
            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3 mb-2">Problem</div>
                <p className="text-ink-2 leading-relaxed">{research.problem}</p>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3 mb-2">Question</div>
                <p className="text-ink-2 leading-relaxed">{research.question}</p>
              </div>
            </div>
            <div className="mt-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3 mb-2">Abstract</div>
              <p className="text-ink-2 leading-relaxed">{research.summary}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              <TextLink href={research.paper}>Paper on GitHub</TextLink>
              <TextLink href={research.notebook}>Analysis notebook</TextLink>
            </div>
          </div>
        </Reveal>

        {/* research questions */}
        <Reveal className="grid gap-px bg-rule border border-rule rounded-xl overflow-hidden sm:grid-cols-2 lg:grid-cols-4 mb-16">
          {research.rqs.map((r) => (
            <div key={r.id} className="bg-card p-5">
              <div className="font-mono text-xs text-accent">{r.id}</div>
              <p className="mt-2 text-sm text-ink leading-relaxed">{r.q}</p>
            </div>
          ))}
        </Reveal>

        {/* methodology */}
        <Reveal className="mb-6 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Methodology</Reveal>
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 mb-20">
          {research.methods.map((m, i) => (
            <Reveal key={m.t} delay={(i % 3) * 80} className="border-t border-ink/15 pt-4">
              <div className="flex gap-3">
                <span className="font-mono text-xs text-accent pt-1">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-medium text-ink">{m.t}</h3>
                  <p className="mt-2 text-sm text-ink-2 leading-relaxed">{m.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* figures */}
        <Reveal className="mb-6"><ModelChart /></Reveal>
        <div className="grid gap-6 lg:grid-cols-2 mb-20">
          <ShapChart />
          <ScenarioChart />
        </div>

        {/* findings */}
        <Reveal className="mb-6 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Findings</Reveal>
        <div className="grid gap-6 md:grid-cols-2 mb-14">
          {research.findings.map((f, i) => (
            <Reveal key={f.id} delay={(i % 2) * 80} className="rounded-xl bg-card border border-rule p-6">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">{f.id}</span>
                <h3 className="font-serif text-xl text-ink">{f.t}</h3>
              </div>
              <p className="mt-3 text-sm text-ink-2 leading-relaxed">{f.d}</p>
            </Reveal>
          ))}
        </div>

        {/* contributions */}
        <Reveal className="grid gap-6 md:grid-cols-12 items-start mb-14">
          <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3 pt-1">Research contribution</div>
          <ol className="md:col-span-9 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {research.contributions.map((c, i) => (
              <li key={c} className="flex gap-3 text-sm text-ink leading-relaxed">
                <span className="font-mono text-xs text-accent pt-0.5">{String(i + 1).padStart(2, '0')}</span>{c}
              </li>
            ))}
          </ol>
        </Reveal>

        {/* limitations */}
        <Reveal className="grid gap-6 md:grid-cols-12 items-start">
          <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3 pt-1">Stated limitations</div>
          <ul className="md:col-span-9 space-y-3">
            {research.limits.map((l) => (
              <li key={l} className="flex gap-3 text-sm text-ink-2 leading-relaxed">
                <span className="mt-2 h-px w-3 shrink-0 bg-ink-3" aria-hidden />{l}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>
    </div>
  )
}
