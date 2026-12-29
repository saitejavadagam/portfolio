import { Award, BadgeCheck, ShieldCheck, Trophy } from 'lucide-react'
import { achievements } from '../data/portfolio'

const iconById = {
  dsa: Trophy,
  internships: BadgeCheck,
  cisco: ShieldCheck,
}

export default function Achievements() {
  const [primary, ...rest] = achievements

  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-up max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
            04. Achievements
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Problem Solving &amp; Certifications
          </h2>
        </div>

        {primary && (
          <div className="reveal-up surface-card mt-10 rounded-xl glass-panel p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-sky-400">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-0.5 font-mono text-xs text-sky-400">
                    {primary.badge}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  {primary.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl">
                  {primary.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {primary.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-800 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4 text-center">
                  <div className="font-display text-2xl font-bold text-white">1%</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500 mt-1">
                    LeetCode Rank
                  </div>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4 text-center">
                  <div className="font-display text-2xl font-bold text-white">1.6k+</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500 mt-1">
                    LeetCode Solved
                  </div>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4 text-center">
                  <div className="font-display text-2xl font-bold text-white">4.3k+</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500 mt-1">
                    Total DSA
                  </div>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4 text-center">
                  <div className="font-display text-2xl font-bold text-white">2★</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500 mt-1">
                    CodeChef Rating
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          {rest.map((item) => {
            const Icon = iconById[item.id] || Award
            return (
              <div
                key={item.id}
                className="reveal-up surface-card rounded-xl glass-panel p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] text-sky-400">
                      {item.badge}
                    </span>
                  </div>

                  <div className="mt-4 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    {item.category}
                  </div>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-800 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tag}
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
