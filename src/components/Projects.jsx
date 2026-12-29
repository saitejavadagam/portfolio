import { ExternalLink, Github, Image as ImageIcon } from 'lucide-react'
import { projects } from '../data/portfolio'

export default function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-up flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
              03. Projects
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Selected Projects
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-xs">
            Full-stack, mobile, and computer vision work. Click a card for implementation notes.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelectProject(project)
                }
              }}
              className="reveal-up surface-card group rounded-xl glass-panel overflow-hidden flex flex-col justify-between cursor-pointer hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-sky-400/50"
            >
              <div>
                {/* Aspect-video screenshot placeholder */}
                <div className="aspect-video w-full border-b border-slate-800/80 bg-slate-900/90 overflow-hidden flex items-center justify-center relative">
                  {project.screenshot ? (
                    <img
                      src={project.screenshot}
                      alt={`${project.title} screenshot`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-2 text-slate-500 p-4 text-center">
                      <ImageIcon className="h-7 w-7 stroke-[1.5]" />
                      <span className="font-mono text-[11px] text-slate-400">
                        Screenshot placeholder
                      </span>
                      <span className="font-mono text-[10px] text-slate-600">
                        {project.screenshotHint}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] text-sky-400">
                      {project.roleTag}
                    </span>
                    <span className="font-mono text-xs text-slate-500">
                      {project.date}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-white group-hover:text-sky-300 transition-colors">
                    {project.title}
                  </h3>

                  {/* Concise 1-2 line summary */}
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {project.summary}
                  </p>

                  {/* Tech Stack */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-slate-800 bg-slate-950/70 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer with direct GitHub & Live Demo links */}
              <div className="px-6 py-4 border-t border-slate-800/80 bg-slate-950/40 flex items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-sky-400 transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-sky-400 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Live Demo</span>
                  </a>
                </div>

                <span className="font-mono text-[11px] text-slate-500 group-hover:text-sky-400 transition-colors">
                  Details →
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
