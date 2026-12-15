import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

// Fades its children in once they scroll into view.
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect() } },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${shown ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

export function Section({ id, num, title, children, className = '', bare = false }) {
  const head = (
    <Reveal className="mb-8 flex items-baseline gap-4">
      <span className="font-mono text-xs text-accent">{num}</span>
      <h2 id={`${id}-title`} className="font-serif text-[1.9rem] sm:text-[2.1rem] font-light tracking-tight text-ink">{title}</h2>
    </Reveal>
  )
  if (bare) return <div id={id} aria-labelledby={`${id}-title`} className={className}>{head}{children}</div>
  return (
    <section id={id} className={`mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-16 border-t border-rule ${className}`} aria-labelledby={`${id}-title`}>
      {head}
      {children}
    </section>
  )
}

export function Band({ children, className = '' }) {
  return <section className={`mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-16 border-t border-rule ${className}`}>{children}</section>
}

export function Tag({ children, strong = false }) {
  return (
    <span className={`inline-block font-mono text-[11px] leading-none px-2 py-1.5 rounded border ${strong ? 'border-accent/40 text-accent bg-accent-soft/60' : 'border-rule text-ink-2'}`}>
      {children}
    </span>
  )
}

export function TextLink({ href, children, className = '' }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-ink hover:text-accent transition-colors ${className}`}
    >
      <span className="border-b border-ink/30 group-hover:border-accent pb-0.5">{children}</span>
      {external && <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />}
    </a>
  )
}

export function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.42c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

export function LinkedinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}
