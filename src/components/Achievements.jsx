import { Award, BadgeCheck, ShieldCheck, Trophy } from 'lucide-react'
import SpotlightCard from './SpotlightCard'
import { achievements } from '../data/portfolio'

const iconById = {
  dsa: Trophy,
  internships: BadgeCheck,
  cisco: ShieldCheck,
}

const colorMap = {
  amber: {
    icon: 'bg-amber-500/15 border-amber-400/35 text-amber-300',
    badge: 'bg-amber-500/12 border-amber-400/30 text-amber-300',
    spot: 'rgba(245, 158, 11, 0.16)',
  },
  sky: {
    icon: 'bg-sky-500/15 border-sky-400/35 text-sky-300',
    badge: 'bg-sky-500/12 border-sky-400/30 text-sky-300',
    spot: 'rgba(56, 189, 248, 0.15)',
  },
  emerald: {
    icon: 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300',
    badge: 'bg-emerald-500/12 border-emerald-400/30 text-emerald-300',
    spot: 'rgba(16, 185, 129, 0.15)',
  },
}

export default function Achievements() {
  const [primary, ...rest] = achievements

  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-up max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
            <span className="h-px w-8 bg-sky-400/60" />
            <span>04. Recognition &amp; Credentials</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Proven algorithmic rigor &amp; <span className="text-gradient-java">verified learning</span>.
          </h2>
        </div>

        {/* Highlight Banner for Top 1% LeetCode */}
        {primary && (
          <SpotlightCard
            spotlightColor={colorMap[primary.accent].spot}
            className="reveal-up mt-12 rounded-3xl glass-panel p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${colorMap[primary.accent].icon}`}
                  >
                    <Trophy className="h-6 w-6" />
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-xs font-medium ${colorMap[primary.accent].badge}`}
                  >
                    {primary.badge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl sm:text-3xl font-bold text-white">
                  {primary.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl">
                  {primary.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {primary.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-amber-400/25 bg-amber-500/8 px-3 py-1.5 font-mono text-xs text-amber-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-center">
                  <div className="font-display text-3xl font-bold text-amber-300">1%</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mt-1">
                    LeetCode Rank
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-center">
                  <div className="font-display text-3xl font-bold text-sky-300">1.6k+</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mt-1">
                    LeetCode Solved
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-center">
                  <div className="font-display text-3xl font-bold text-emerald-300">4.3k+</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mt-1">
                    Total DSA
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-center">
                  <div className="font-display text-3xl font-bold text-white">2★</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mt-1">
                    CodeChef Rating
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        )}

        {/* Secondary Credentials */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {rest.map((item) => {
            const Icon = iconById[item.id] || Award
            const c = colorMap[item.accent] || colorMap.sky
            return (
              <SpotlightCard
                key={item.id}
                spotlightColor={c.spot}
                className="reveal-up rounded-2xl glass-panel p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${c.icon}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${c.badge}`}>
                      {item.badge}
                    </span>
                  </div>

                  <div className="mt-5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    {item.category}
                  </div>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-700/70 bg-slate-900/75 px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {tag}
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
