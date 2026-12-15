import { useEffect, useState } from 'react'
import { Menu, X, Moon, Sun } from 'lucide-react'
import { research } from '../data/content'

export const sections = [
  ['Home', 'top'],
  ['About', 'about'],
  ['Education', 'education'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Involvement', 'involvement'],
  ...(research.show ? [['Research', 'research']] : []),
  ['Certifications', 'certifications'],
  ['Contact', 'contact'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    // highlight the section currently in view
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch (e) {}
  }

  const ThemeIcon = dark ? Sun : Moon
  const themeLabel = dark ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'bg-paper/85 backdrop-blur-md border-b border-rule' : 'border-b border-transparent'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 bg-card px-3 py-2 rounded">Skip to content</a>
      <nav className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between gap-6" aria-label="Main">
        <a href="#top" className="font-serif text-lg tracking-tight text-ink shrink-0" aria-label="Aabha Chaudhari — back to top">
          Aabha<span className="text-accent">.</span>
        </a>
        <div className="hidden lg:flex items-center gap-5">
          {sections.slice(1).map(([l, id]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              className={`relative text-[13px] transition-colors ${active === id ? 'text-ink' : 'text-ink-3 hover:text-ink'}`}
            >
              {l}
              <span className={`absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-300 ${active === id ? 'w-full' : 'w-0'}`} aria-hidden />
            </a>
          ))}
          <button onClick={toggleTheme} className="p-2 -mr-2 text-ink-3 hover:text-ink" aria-label={themeLabel}><ThemeIcon size={16} /></button>
        </div>
        <div className="flex lg:hidden items-center gap-1">
          <button onClick={toggleTheme} className="p-2 text-ink-2" aria-label={themeLabel}><ThemeIcon size={18} /></button>
          <button onClick={() => setOpen(!open)} className="p-2 -mr-2 text-ink" aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="lg:hidden border-t border-rule px-5 sm:px-8 pb-5 pt-2 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="mx-auto max-w-6xl grid sm:grid-cols-2 sm:gap-x-10">
            {sections.map(([l, id], i) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={`flex items-baseline gap-4 py-3 border-b border-rule/60 font-serif text-xl ${active === id ? 'text-accent' : 'text-ink'}`}>
                <span className="font-mono text-[11px] text-ink-3 w-5">{String(i).padStart(2, '0')}</span>{l}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
