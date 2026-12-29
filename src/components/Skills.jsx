import { useState } from 'react'
import { Brain, Cloud, Code2, Database, Server } from 'lucide-react'
import { skillCategories } from '../data/portfolio'

const iconMap = {
  backend: Server,
  languages: Code2,
  databases: Database,
  devops: Cloud,
  ai: Brain,
}

export default function Skills() {
  const [selected, setSelected] = useState('all')

  const visibleCategories =
    selected === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === selected)

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
              02. Skills
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Technologies I work with.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelected('all')}
              className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-colors duration-200 ${
                selected === 'all'
                  ? 'bg-sky-500/15 text-sky-400 border border-sky-400/40'
                  : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              All
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelected(cat.id)}
                className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-colors duration-200 ${
                  selected === cat.id
                    ? 'bg-sky-500/15 text-sky-400 border border-sky-400/40'
                    : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                {cat.shortName}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`mt-10 grid gap-5 ${
            selected === 'all'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 max-w-2xl'
          }`}
        >
          {visibleCategories.map((cat) => {
            const Icon = iconMap[cat.id] || Code2
            const isWide = selected === 'all' && cat.id === 'backend'

            return (
              <div
                key={cat.id}
                className={`reveal-up surface-card rounded-xl glass-panel p-6 flex flex-col justify-between ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] text-slate-500">
                      {cat.skills.length} tools
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-200 hover:border-sky-400/40 hover:text-sky-300 transition-colors duration-150"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
