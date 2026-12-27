import { useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ChevronDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react'
import ThreeHeroScene from './ThreeHeroScene'
import MagneticButton from './MagneticButton'
import { marqueeTech, profile } from '../data/portfolio'

export default function Hero({ onOpenResume }) {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const full = profile.roles[roleIdx]
    let timer

    if (!isDeleting && displayText.length === full.length) {
      timer = setTimeout(() => setIsDeleting(true), 1700)
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false)
      setRoleIdx((prev) => (prev + 1) % profile.roles.length)
    } else {
      const delay = isDeleting ? 34 : 62
      timer = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? full.slice(0, displayText.length - 1)
            : full.slice(0, displayText.length + 1)
        )
      }, delay)
    }

    return () => {
      if (timer) clearTimeout(timer)
    }
  }, [displayText, isDeleting, roleIdx])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-28 overflow-hidden"
    >
      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex-1 flex items-center">
        <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center py-6 lg:py-10">
          {/* Left Content Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Status Badge */}
            <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 status-pulse" />
              <span className="font-mono text-xs font-medium text-emerald-300">
                {profile.availability}
              </span>
            </div>

            {/* Greeting & Main Name */}
            <p className="hero-stagger mt-6 font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-sky-400/90">
              Hello, I am
            </p>

            <h1 className="hero-stagger mt-2 font-display text-5xl sm:text-6xl xl:text-[4.65rem] font-bold tracking-tight leading-[1.03]">
              <span className="text-white block">Sai Teja</span>
              <span className="text-gradient-primary block">Vadagam</span>
            </h1>

            {/* Dynamic Typewriter Role */}
            <div className="hero-stagger mt-5 flex items-center gap-2 min-h-[2rem]">
              <span className="font-mono text-emerald-400 text-sm sm:text-base">&gt;</span>
              <span className="font-mono text-base sm:text-xl font-medium text-slate-200">
                {displayText}
                <span className="ml-0.5 inline-block h-5 w-[2px] bg-sky-400 align-middle caret-blink" />
              </span>
            </div>

            {/* Concise Value Proposition */}
            <p className="hero-stagger mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-400">
              Engineering resilient <span className="text-slate-200 font-medium">Java &amp; Spring Boot microservices</span>,
              modern <span className="text-slate-200 font-medium">React</span> interfaces, and cloud-native
              systems on Docker &amp; Kubernetes. Backed by{' '}
              <span className="text-sky-300 font-medium">Top 1% LeetCode</span> algorithmic rigor
              (1,600+ solved).
            </p>

            {/* Primary Action Buttons */}
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                onClick={() => scrollTo('projects')}
                className="btn-sheen group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_12px_32px_rgba(14,165,233,0.32)] hover:shadow-[0_16px_42px_rgba(16,185,129,0.42)]"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo('contact')}
                className="btn-sheen inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md hover:border-sky-400/50 hover:bg-slate-800/70"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                <span>Get in Touch</span>
              </MagneticButton>

              <button
                onClick={onOpenResume}
                className="sm:hidden inline-flex items-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/10 px-4 py-3 text-xs font-semibold text-sky-200"
              >
                <span>Resume</span>
              </button>
            </div>

            {/* Social Links & Location Meta */}
            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <MagneticButton
                  as="a"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-sky-400/60 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton
                  as="a"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-sky-400/60 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton
                  as="a"
                  href={`mailto:${profile.email}`}
                  aria-label="Email Sai Teja Vadagam"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-emerald-400/60 hover:text-emerald-300"
                >
                  <Mail className="h-4 w-4" />
                </MagneticButton>
              </div>

              <span className="hidden sm:inline-block h-5 w-px bg-slate-800" />

              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-amber-400" />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Three.js 3D Microservices Core */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="hero-scene relative w-full max-w-[500px] aspect-square">
              {/* Soft radial backdrop glow behind 3D canvas */}
              <div
                className="pointer-events-none absolute inset-10 rounded-full bg-gradient-to-tr from-sky-500/20 via-emerald-500/12 to-amber-400/10 blur-3xl"
                aria-hidden="true"
              />

              <ThreeHeroScene />

              {/* Floating subtle metric glass badges */}
              <div className="hidden sm:flex animate-float absolute top-8 -left-2 items-center gap-2.5 rounded-2xl glass-panel px-3.5 py-2.5 shadow-xl">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 border border-amber-400/30">
                  <Sparkles className="h-4 w-4 text-amber-300" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white leading-none">
                    Top 1%
                  </div>
                  <div className="font-mono text-[10px] text-slate-400 mt-0.5">
                    LeetCode · 1,600+
                  </div>
                </div>
              </div>

              <div
                className="hidden sm:flex animate-float absolute bottom-10 -right-2 items-center gap-2.5 rounded-2xl glass-panel px-3.5 py-2.5 shadow-xl"
                style={{ animationDelay: '1.8s' }}
              >
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.9)]" />
                <div>
                  <div className="font-display text-sm font-bold text-white leading-none">
                    Spring Boot · K8s
                  </div>
                  <div className="font-mono text-[10px] text-slate-400 mt-0.5">
                    Microservices Ready
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-slate-800/70 bg-slate-950/60 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-slate-400 backdrop-blur-sm whitespace-nowrap">
                Move cursor to orbit 3D core
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue + Infinite Tech Stack Marquee */}
      <div className="relative z-10 mt-4">
        <div className="flex justify-center pb-5">
          <button
            onClick={() => scrollTo('about')}
            aria-label="Scroll to About section"
            className="group flex flex-col items-center gap-1 text-slate-500 hover:text-sky-300 transition-colors"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em]">Scroll</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </button>
        </div>

        <div className="relative border-y border-slate-800/70 bg-slate-950/55 py-4 backdrop-blur-md overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#050810] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#050810] to-transparent z-10" />

          <div className="animate-marquee flex items-center gap-8">
            {[...marqueeTech, ...marqueeTech].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-3 font-mono text-xs sm:text-sm text-slate-400 whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400/70" />
                <span className="hover:text-white transition-colors">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
