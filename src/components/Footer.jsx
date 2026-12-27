import { ArrowUp } from 'lucide-react'
import MagneticButton from './MagneticButton'
import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-800/80 bg-slate-950/60 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <div className="font-display text-sm font-semibold text-white">
            {profile.name}
          </div>
          <div className="font-mono text-xs text-slate-500 mt-0.5">
            Built with React, Vite, Tailwind, GSAP, Three.js &amp; tsParticles
          </div>
        </div>

        <MagneticButton
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2 font-mono text-xs text-slate-300 hover:border-sky-400/50 hover:text-sky-200 transition-colors"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </MagneticButton>
      </div>
    </footer>
  )
}
