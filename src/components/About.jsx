import { GraduationCap, MapPin, Calendar, Terminal } from 'lucide-react'
import SpotlightCard from './SpotlightCard'
import { heroCodeLines, metrics, profile } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="reveal-up flex flex-col gap-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
            <span className="h-px w-8 bg-sky-400/60" />
            <span>01. Profile</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Building scalable backends with <span className="text-gradient-java">engineering precision</span>.
          </h2>
        </div>

        {/* Main Bento Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Summary & Education Card */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <SpotlightCard className="reveal-up rounded-2xl glass-panel p-6 sm:p-8 h-full">
              <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                {profile.summary}
              </p>

              <div className="mt-8 pt-6 border-t border-slate-800/80">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-500/12 border border-sky-400/30 text-sky-300">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {profile.education.institution}
                      </h3>
                      <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-0.5 font-mono text-xs font-semibold text-amber-300">
                        CGPA {profile.education.cgpa}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-300">
                      {profile.education.degree}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-sky-400" />
                        {profile.education.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                        {profile.education.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Interactive Java / Spring Boot Controller Snippet */}
          <div className="lg:col-span-5">
            <SpotlightCard
              spotlightColor="rgba(16, 185, 129, 0.16)"
              tilt
              tiltIntensity={5}
              className="reveal-up rounded-2xl glass-panel overflow-hidden h-full flex flex-col justify-between"
            >
              {/* Editor Chrome */}
              <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-950/60 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                  <span>SaiTejaVadagam.java</span>
                </div>
                <span className="font-mono text-[10px] text-emerald-400">JDK 21</span>
              </div>

              {/* Code Content */}
              <div className="p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-7 overflow-x-auto flex-1 flex flex-col justify-center">
                {heroCodeLines.map((line, i) => (
                  <div key={i} className="flex items-start gap-4 group hover:bg-slate-800/30 rounded px-1.5 -mx-1.5 transition-colors">
                    <span className="w-4 shrink-0 select-none text-right text-slate-600 group-hover:text-slate-400">
                      {i + 1}
                    </span>
                    <div className="whitespace-pre">
                      {line.tokens.map((tok, j) => (
                        <span key={j} className={tok.c}>
                          {tok.t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Status Bar */}
              <div className="flex items-center justify-between border-t border-slate-800/80 bg-slate-950/60 px-4 py-2 font-mono text-[10px] text-slate-500">
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Spring Boot Context Ready
                </span>
                <span>UTF-8 · Java</span>
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Animated Metric Counters Row */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {metrics.map((m, idx) => (
            <SpotlightCard
              key={m.label}
              className="reveal-up rounded-2xl glass-panel p-5 sm:p-6"
            >
              <div className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${m.accent}`}>
                <span
                  className="stat-counter"
                  data-target={m.value}
                  data-decimals={m.decimals}
                  data-suffix={m.suffix}
                  data-index={idx}
                >
                  0{m.suffix}
                </span>
              </div>
              <div className="mt-2 font-medium text-sm text-white">{m.label}</div>
              <div className="mt-0.5 font-mono text-xs text-slate-400">{m.detail}</div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
