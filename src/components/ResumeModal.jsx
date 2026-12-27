import { useEffect } from 'react'
import { Award, Briefcase, Code2, GraduationCap, Mail, Phone, Printer, X } from 'lucide-react'
import { achievements, profile, projects, skillCategories } from '../data/portfolio'

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return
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
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel-strong p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <h3 id="resume-modal-title" className="font-display text-3xl font-bold text-white">
              {profile.name}
            </h3>
            <p className="mt-1 font-mono text-xs text-sky-300">{profile.title}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-sky-400" />
                {profile.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                {profile.phone}
              </span>
              <span>{profile.linkedinDisplay}</span>
              <span>{profile.githubDisplay}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-500/12 px-3.5 py-2 text-xs font-semibold text-sky-200 hover:bg-sky-500/20 transition-colors"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-6 text-sm text-slate-300">
          {/* Summary */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400 mb-2">
              Summary
            </h4>
            <p className="leading-relaxed">{profile.summary}</p>
          </div>

          {/* Education */}
          <div>
            <h4 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sky-400 mb-2">
              <GraduationCap className="h-4 w-4" /> Education
            </h4>
            <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-slate-800/80 bg-slate-950/50 p-4">
              <div>
                <div className="font-semibold text-white">{profile.education.institution}</div>
                <div className="text-slate-400">
                  {profile.education.degree} | CGPA: {profile.education.cgpa}
                </div>
              </div>
              <div className="font-mono text-xs text-slate-400 text-right">
                <div>{profile.education.period}</div>
                <div>{profile.education.location}</div>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div>
            <h4 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sky-400 mb-2">
              <Code2 className="h-4 w-4" /> Technical Skills
            </h4>
            <div className="space-y-2 rounded-xl border border-slate-800/80 bg-slate-950/50 p-4">
              {skillCategories.map((cat) => (
                <div key={cat.id} className="leading-relaxed">
                  <span className="font-semibold text-white">{cat.name}: </span>
                  <span className="text-slate-300">{cat.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h4 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sky-400 mb-2">
              <Briefcase className="h-4 w-4" /> Key Projects
            </h4>
            <div className="space-y-4">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-4"
                >
                  <div className="flex flex-wrap justify-between gap-2">
                    <div className="font-semibold text-white">
                      {p.title}{' '}
                      <span className="font-mono text-xs font-normal text-emerald-300">
                        | {p.tech.join(', ')}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-slate-400">{p.date}</span>
                  </div>
                  <ul className="mt-2 list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-300">
                    {p.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h4 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sky-400 mb-2">
              <Award className="h-4 w-4" /> Achievements &amp; Certifications
            </h4>
            <ul className="space-y-2 rounded-xl border border-slate-800/80 bg-slate-950/50 p-4">
              {achievements.map((a) => (
                <li key={a.id} className="leading-relaxed">
                  <span className="font-semibold text-white">{a.title}: </span>
                  <span className="text-slate-300">{a.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
