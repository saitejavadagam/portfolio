import { useState } from 'react'
import { Brain, Cloud, Code2, Database, Server } from 'lucide-react'
import SpotlightCard from './SpotlightCard'
import { skillCategories } from '../data/portfolio'

const iconMap = {
  backend: Server,
  languages: Code2,
  databases: Database,
  devops: Cloud,
  ai: Brain,
}

const accentStyles = {
  emerald: {
    icon: 'bg-emerald-500/12 border-emerald-400/30 text-emerald-300',
    chip: 'hover:border-emerald-400/50 hover:text-emerald-200 hover:bg-emerald-500/10',
    spot: 'rgba(16, 185, 129, 0.16)',
  },
  amber: {
    icon: 'bg-amber-500/12 border-amber-400/30 text-amber-300',
    chip: 'hover:border-amber-400/50 hover:text-amber-200 hover:bg-amber-500/10',
    spot: 'rgba(245, 158, 11, 0.14)',
  },
  sky: {
    icon: 'bg-sky-500/12 border-sky-400/30 text-sky-300',
    chip: 'hover:border-sky-400/50 hover:text-sky-200 hover:bg-sky-500/10',
    spot: 'rgba(56, 189, 248, 0.15)',
  },
  cyan: {
    icon: 'bg-cyan-500/12 border-cyan-400/30 text-cyan-300',
    chip: 'hover:border-cyan-400/50 hover:text-cyan-200 hover:bg-cyan-500/10',
    spot: 'rgba(34, 211, 238, 0.15)',
  },
  violet: {
    icon: 'bg-violet-500/12 border-violet-400/30 text-violet-300',
    chip: 'hover:border-violet-400/50 hover:text-violet-200 hover:bg-violet-500/10',
    spot: 'rgba(139, 92, 246, 0.15)',
  },
}

export default function Skills() {
  const [selected, setSelected] = useState('all')

  const visibleCategories =
    selected === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === selected)

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Filter Tabs */}
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-emerald-400">
              <span className="h-px w-8 bg-emerald-400/60" />
              <span>02. Technical Stack</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Full-stack toolkit built for <span className="text-gradient-primary">production scale</span>.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelected('all')}
              className={`rounded-xl px-4 py-2 font-mono text-xs font-medium transition-all ${
                selected === 'all'
                  ? 'bg-sky-500/18 text-sky-200 border border-sky-400/45'
                  : 'border border-slate-800 bg-slate-900/50 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              All
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelected(cat.id)}
                className={`rounded-xl px-4 py-2 font-mono text-xs font-medium transition-all ${
                  selected === cat.id
                    ? 'bg-sky-500/18 text-sky-200 border border-sky-400/45'
                    : 'border border-slate-800 bg-slate-900/50 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                {cat.shortName}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid */}
        <div
          className={`mt-12 grid gap-6 ${
            selected === 'all'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 max-w-2xl'
          }`}
        >
          {visibleCategories.map((cat) => {
            const Icon = iconMap[cat.id] || Code2
            const styles = accentStyles[cat.accent] || accentStyles.sky
            const isWide = selected === 'all' && cat.id === 'backend'

            return (
              <SpotlightCard
                key={cat.id}
                spotlightColor={styles.spot}
                className={`reveal-up rounded-2xl glass-panel p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${styles.icon}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      {cat.skills.length} skills
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg border border-slate-700/70 bg-slate-900/75 px-3 py-1.5 font-mono text-xs text-slate-200 transition-all duration-200 hover:-translate-y-0.5 ${styles.chip}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
