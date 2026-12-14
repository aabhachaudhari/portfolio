import { useEffect, useState } from 'react'
import { Menu, X, Moon, Sun } from 'lucide-react'

const links = [
  ['MarketAI', '#marketai'],
  ['Research', '#research'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch (e) {}
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'bg-paper/85 backdrop-blur-md border-b border-rule' : 'border-b border-transparent'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 bg-card px-3 py-2 rounded">Skip to content</a>
      <nav className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between" aria-label="Main">
        <a href="#top" className="font-serif text-lg tracking-tight text-ink" aria-label="Aabha Chaudhari — back to top">
          Aabha<span className="text-accent">.</span>
        </a>
        <div className="hidden md:flex items-center gap-7">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="text-sm text-ink-2 hover:text-ink transition-colors">{l}</a>
          ))}
          <button onClick={toggleTheme} className="p-2 -mr-2 text-ink-2 hover:text-ink" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
        <div className="flex md:hidden items-center gap-1">
          <button onClick={toggleTheme} className="p-2 text-ink-2" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setOpen(!open)} className="p-2 -mr-2 text-ink" aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="md:hidden border-t border-rule px-5 pb-5 pt-2">
          {links.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block py-3 font-serif text-2xl text-ink border-b border-rule/60">{l}</a>
          ))}
        </div>
      )}
    </header>
  )
}
