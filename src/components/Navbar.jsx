import { useEffect, useState } from 'react'
import { FileText, Menu, X } from 'lucide-react'
import MagneticButton from './MagneticButton'
import { profile } from '../data/portfolio'

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 28)

      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(100, (y / max) * 100) : 0)

      let current = ''
      for (const link of navLinks) {
        const el = document.getElementById(link.id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 160) {
            current = link.id
          }
        }
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Scroll progress bar */}
      <div className="h-[2px] w-full bg-slate-900/50">
        <div
          className="h-full bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-400 transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div
        className={`mx-auto transition-all duration-300 ${
          scrolled
            ? 'mt-3 max-w-6xl px-4'
            : 'mt-0 max-w-7xl px-4 sm:px-6 lg:px-8'
        }`}
      >
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 transition-all duration-300 ${
            scrolled
              ? 'h-14 glass-panel-strong shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
              : 'h-20 bg-transparent border border-transparent'
          }`}
        >
          {/* Logo Mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/20 to-emerald-500/20 border border-sky-400/35 font-mono text-xs font-bold text-sky-300 transition-transform duration-300 group-hover:scale-105 group-hover:border-emerald-400/60">
              <span>{profile.shortName}</span>
              <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 status-pulse" />
            </div>
            <div className="hidden sm:block leading-tight">
              <div className="font-display text-sm font-semibold tracking-tight text-white">
                {profile.name}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Java Full Stack
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 rounded-full border border-slate-800/80 bg-slate-900/50 p-1 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeId === link.id
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-sky-500/15 text-sky-300 shadow-[inset_0_0_0_1px_rgba(56,189,248,0.35)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              )
            })}
          </div>

          {/* Right CTA */}
          <div className="flex items-center gap-2">
            <MagneticButton
              onClick={onOpenResume}
              className="btn-sheen hidden sm:inline-flex items-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/10 px-4 py-2 text-xs font-semibold text-sky-200 hover:bg-sky-500/20 hover:border-sky-400/60 transition-colors"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </MagneticButton>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/70 text-slate-200 hover:border-sky-400/50 transition-colors"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="mt-2 rounded-2xl glass-panel-strong p-4 md:hidden shadow-2xl">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                    activeId === link.id
                      ? 'bg-sky-500/15 text-sky-300'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setMenuOpen(false)
                  onOpenResume()
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/15 px-4 py-2.5 text-sm font-semibold text-sky-200"
              >
                <FileText className="h-4 w-4" />
                <span>View Resume Snapshot</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
