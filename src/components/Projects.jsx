import { ArrowUpRight, Calendar, Layers, Sparkles } from 'lucide-react'
import SpotlightCard from './SpotlightCard'
import { projects } from '../data/portfolio'

const badgeColor = {
  emerald: 'border-emerald-400/35 bg-emerald-500/12 text-emerald-300',
  sky: 'border-sky-400/35 bg-sky-500/12 text-sky-300',
  amber: 'border-amber-400/35 bg-amber-500/12 text-amber-300',
}

export default function Projects({ onSelectProject }) {
  const [featured, ...others] = projects

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="reveal-up flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-amber-400">
              <span className="h-px w-8 bg-amber-400/60" />
              <span>03. Featured Work</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Systems engineered for <span className="text-gradient-primary">real-world load</span>.
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-400 max-w-xs">
            Hover for 3D tilt · Click any project to inspect its architecture flow.
          </p>
        </div>

        {/* Flagship Featured Project */}
        {featured && (
          <SpotlightCard
            spotlightColor={featured.spotlight}
            tilt
            tiltIntensity={4}
            onClick={() => onSelectProject(featured)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelectProject(featured)
              }
            }}
            className="reveal-up group mt-12 rounded-3xl glass-panel p-6 sm:p-10 cursor-pointer transition-shadow duration-300 hover:shadow-[0_24px_70px_rgba(16,185,129,0.14)] focus:outline-none focus:ring-2 focus:ring-sky-400/60"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${badgeColor[featured.accent]}`}
                  >
                    <Sparkles className="h-3 w-3" />
                    {featured.roleTag}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <Calendar className="h-3.5 w-3.5" />
                    {featured.date}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl sm:text-4xl font-bold text-white group-hover:text-emerald-200 transition-colors">
                  {featured.title}
                </h3>
                <p className="mt-1 font-mono text-xs sm:text-sm text-sky-300/90">
                  {featured.subtitle}
                </p>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                  {featured.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-slate-700/80 bg-slate-900/75 px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 group-hover:text-emerald-200">
                  <Layers className="h-4 w-4" />
                  <span>Inspect Architecture &amp; Details</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>

              {/* Right Side Visual Pipeline Preview */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                      System Flow
                    </span>
                    <span className="font-mono text-[10px] text-emerald-400">
                      ● 50+ RPS Verified
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {featured.architecture.map((node, i) => (
                      <div key={node.step} className="relative">
                        <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 transition-colors group-hover:border-emerald-400/25">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-[11px] font-semibold text-emerald-400">
                              {node.step}
                            </span>
                            <div>
                              <div className="text-sm font-semibold text-white">
                                {node.name}
                              </div>
                              <div className="font-mono text-[11px] text-slate-400">
                                {node.detail}
                              </div>
                            </div>
                          </div>
                        </div>
                        {i < featured.architecture.length - 1 && (
                          <div className="ml-6 h-2.5 w-px bg-gradient-to-b from-emerald-400/50 to-sky-400/30" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        )}

        {/* Secondary Projects Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {others.map((project) => (
            <SpotlightCard
              key={project.id}
              spotlightColor={project.spotlight}
              tilt
              tiltIntensity={6}
              onClick={() => onSelectProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelectProject(project)
                }
              }}
              className="reveal-up group rounded-2xl glass-panel p-6 sm:p-8 flex flex-col justify-between cursor-pointer hover:shadow-[0_20px_50px_rgba(14,165,233,0.12)] focus:outline-none focus:ring-2 focus:ring-sky-400/60"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${badgeColor[project.accent]}`}
                  >
                    {project.roleTag}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{project.date}</span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-white group-hover:text-sky-200 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-400">{project.subtitle}</p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>

                {/* Quick Metrics Row */}
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {project.stats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-2.5 text-center"
                    >
                      <div className="font-display text-xs sm:text-sm font-bold text-white truncate">
                        {s.value}
                      </div>
                      <div className="font-mono text-[10px] text-slate-400 truncate mt-0.5">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-col gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-800 bg-slate-900/75 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300 group-hover:text-sky-200">
                  <span>View Deep-Dive &amp; Architecture</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
