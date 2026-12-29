import { Calendar, GraduationCap, MapPin, User } from 'lucide-react'
import { metrics, profile } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="reveal-up max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
            01. About
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            I build Java &amp; Spring Boot APIs and React frontends.
          </h2>
        </div>

        {/* Clean About Me + Photo Card alongside Education */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Compact About Me card with profile photo space */}
          <div className="reveal-up lg:col-span-7 surface-card rounded-xl glass-panel p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
            {/* Profile photo slot */}
            <div className="shrink-0 w-28 sm:w-36 aspect-square rounded-xl border border-slate-700/80 bg-slate-900/80 overflow-hidden flex items-center justify-center">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-1.5 text-slate-500 p-3 text-center">
                  <User className="h-8 w-8 stroke-[1.5]" />
                  <span className="font-mono text-[10px] leading-tight">
                    profile.jpg
                  </span>
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-display text-lg font-semibold text-white">
                About Me
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                {profile.summary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Currently focused on full-stack Java roles where I can contribute to backend services,
                database performance, and practical product features.
              </p>
            </div>
          </div>

          {/* Education Card */}
          <div className="reveal-up lg:col-span-5 surface-card rounded-xl glass-panel p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-sky-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-sky-400">
                  CGPA {profile.education.cgpa}
                </span>
              </div>

              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                {profile.education.institution}
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                {profile.education.degree}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-sky-400" />
                {profile.education.period}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-sky-400" />
                {profile.education.location}
              </span>
            </div>
          </div>
        </div>

        {/* Understated Stat Cards */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m, idx) => (
            <div
              key={m.label}
              className="reveal-up surface-card rounded-xl glass-panel p-5 sm:p-6"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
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
              <div className="mt-1.5 text-sm font-medium text-sky-400">{m.label}</div>
              <div className="mt-0.5 font-mono text-xs text-slate-500">{m.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
