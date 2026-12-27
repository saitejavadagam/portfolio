import { useEffect } from 'react'
import { ArrowRight, Calendar, CheckCircle2, Github, X } from 'lucide-react'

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
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl glass-panel-strong p-6 sm:p-9 shadow-[0_32px_100px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-sky-400/60 hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="pr-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-sky-400/35 bg-sky-500/12 px-3 py-1 font-mono text-[11px] font-medium text-sky-300">
              {project.roleTag}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <Calendar className="h-3.5 w-3.5" />
              {project.date}
            </span>
          </div>

          <h3
            id="project-modal-title"
            className="mt-4 font-display text-3xl sm:text-4xl font-bold text-white"
          >
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-sm text-emerald-300">{project.subtitle}</p>
        </div>

        {/* Metrics strip */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {project.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 text-center"
            >
              <div className="font-display text-base sm:text-lg font-bold text-white">
                {s.value}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Architecture Flow Diagram */}
        <div className="mt-7 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-5">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-4">
            Architecture Pipeline
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-stretch">
            {project.architecture.map((node, i) => (
              <div key={node.step} className="relative flex flex-col justify-center rounded-xl border border-slate-700/70 bg-slate-900/90 p-3.5">
                <span className="font-mono text-[10px] font-semibold text-sky-400">
                  STEP {node.step}
                </span>
                <div className="mt-1 text-sm font-semibold text-white">{node.name}</div>
                <div className="mt-0.5 font-mono text-[11px] text-slate-400 leading-snug">
                  {node.detail}
                </div>
                {i < project.architecture.length - 1 && (
                  <ArrowRight className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 h-4 w-4 text-emerald-400 bg-slate-950 rounded-full" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Highlights */}
        <div className="mt-7">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-3">
            Key Engineering Highlights
          </h4>
          <ul className="space-y-3">
            {project.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-slate-300">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech stack */}
        <div className="mt-7">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-3">
            Technologies Used
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:opacity-95 transition-opacity"
          >
            <Github className="h-4 w-4" />
            <span>Explore on GitHub</span>
          </a>

          <button
            onClick={onClose}
            className="rounded-xl border border-slate-700/80 bg-slate-900/70 px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-500 transition-colors"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  )
}
