import { useEffect } from 'react'
import { Calendar, CheckCircle2, ExternalLink, Github, Image as ImageIcon, X } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl glass-panel-strong p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:border-sky-400/60 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="pr-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] text-sky-400">
              {project.roleTag}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <Calendar className="h-3.5 w-3.5" />
              {project.date}
            </span>
          </div>

          <h3
            id="project-modal-title"
            className="mt-4 font-display text-2xl sm:text-3xl font-bold text-white"
          >
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-slate-400">{project.subtitle}</p>
        </div>

        {/* Screenshot preview */}
        <div className="mt-6 aspect-video w-full rounded-xl border border-slate-800 bg-slate-900/80 overflow-hidden flex items-center justify-center">
          {project.screenshot ? (
            <img
              src={project.screenshot}
              alt={`${project.title} preview`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 text-slate-500 p-4 text-center">
              <ImageIcon className="h-8 w-8 stroke-[1.5]" />
              <span className="font-mono text-xs text-slate-400">
                Add screenshot at {project.screenshotHint}
              </span>
            </div>
          )}
        </div>

        {/* Key metrics */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          {project.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-center"
            >
              <div className="font-display text-sm sm:text-base font-semibold text-white">
                {s.value}
              </div>
              <div className="font-mono text-[10px] text-slate-500 mt-0.5">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <p className="mt-6 text-sm sm:text-base leading-relaxed text-slate-300">
          {project.summary}
        </p>

        {/* Highlights */}
        <div className="mt-6">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-3">
            Implementation Notes
          </h4>
          <ul className="space-y-2.5">
            {project.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech stack */}
        <div className="mt-6">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-3">
            Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-300 transition-colors"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 hover:border-sky-400/60 hover:text-white transition-colors"
            >
              <ExternalLink className="h-4 w-4 text-sky-400" />
              <span>Live Demo</span>
            </a>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
