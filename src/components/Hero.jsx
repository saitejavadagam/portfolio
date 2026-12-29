import { useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ChevronDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react'
import ThreeHeroScene from './ThreeHeroScene'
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
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex-1 flex items-center">
        <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center py-6 lg:py-10">
          {/* Left Content Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              <span className="font-mono text-xs text-slate-300">
                {profile.availability}
              </span>
            </div>

            <p className="hero-stagger mt-6 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
              Hi, I&apos;m
            </p>

            <h1 className="hero-stagger mt-2 font-display text-5xl sm:text-6xl xl:text-[4.5rem] font-bold tracking-tight leading-[1.04] text-white">
              Sai Teja <span className="text-sky-400">Vadagam</span>
            </h1>

            <div className="hero-stagger mt-4 flex items-center gap-2 min-h-[2rem]">
              <span className="font-mono text-sky-400 text-sm sm:text-base">&gt;</span>
              <span className="font-mono text-base sm:text-lg text-slate-300">
                {displayText}
                <span className="ml-0.5 inline-block h-4 w-[2px] bg-sky-400 align-middle caret-blink" />
              </span>
            </div>

            <p className="hero-stagger mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-400">
              CS graduate building Java &amp; Spring Boot REST APIs, React frontends, and containerized
              web apps. Top 1% on LeetCode with 1,600+ problems solved.
            </p>

            {/* Primary Actions */}
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-300 transition-colors duration-200"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-medium text-slate-200 hover:border-sky-400/60 hover:text-white transition-colors duration-200"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                <span>Get in Touch</span>
              </button>

              <button
                onClick={onOpenResume}
                className="sm:hidden inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3 text-xs font-medium text-slate-300"
              >
                <span>Resume</span>
              </button>
            </div>

            {/* Social Links & Location */}
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-sky-400/60 hover:text-sky-400 transition-colors duration-200"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-sky-400/60 hover:text-sky-400 transition-colors duration-200"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email Sai Teja Vadagam"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-sky-400/60 hover:text-sky-400 transition-colors duration-200"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>

              <span className="hidden sm:inline-block h-4 w-px bg-slate-800" />

              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-sky-400" />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Understated Geometric 3D Wireframe */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="hero-scene relative w-full max-w-[440px] aspect-square">
              <ThreeHeroScene />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue + Tech Marquee */}
      <div className="relative z-10 mt-4">
        <div className="flex justify-center pb-5">
          <button
            onClick={() => scrollTo('about')}
            aria-label="Scroll to About section"
            className="flex flex-col items-center gap-1 text-slate-500 hover:text-sky-400 transition-colors"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>

        <div className="relative border-y border-slate-800/80 bg-slate-950/50 py-3.5 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#090b10] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#090b10] to-transparent z-10" />

          <div className="animate-marquee flex items-center gap-8">
            {[...marqueeTech, ...marqueeTech].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-3 font-mono text-xs text-slate-400 whitespace-nowrap"
              >
                <span className="h-1 w-1 rounded-full bg-slate-600" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
