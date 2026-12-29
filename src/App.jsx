import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle2 } from 'lucide-react'
import ParticleBackground from './components/ParticleBackground'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'
import ResumeModal from './components/ResumeModal'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const rootRef = useRef(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

  const showToast = useCallback((message) => {
    setToast(message)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(null), 3200)
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      document.querySelectorAll('.stat-counter').forEach((el) => {
        const target = parseFloat(el.dataset.target || '0')
        const decimals = parseInt(el.dataset.decimals || '0', 10)
        const suffix = el.dataset.suffix || ''
        el.textContent = `${decimals > 0 ? target.toFixed(decimals) : Math.round(target).toLocaleString()}${suffix}`
      })
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
      tl.fromTo(
        '.hero-stagger',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 }
      ).fromTo(
        '.hero-scene',
        { opacity: 0 },
        { opacity: 1, duration: 0.7 },
        '-=0.35'
      )

      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        )
      })

      gsap.utils.toArray('.stat-counter').forEach((el) => {
        const target = parseFloat(el.dataset.target || '0')
        const decimals = parseInt(el.dataset.decimals || '0', 10)
        const suffix = el.dataset.suffix || ''
        const obj = { val: 0 }

        gsap.to(obj, {
          val: target,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            const formatted =
              decimals > 0
                ? obj.val.toFixed(decimals)
                : Math.round(obj.val).toLocaleString()
            el.textContent = `${formatted}${suffix}`
          },
        })
      })
    }, rootRef)

    return () => {
      ctx.revert()
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#0b0f17] text-slate-100">
      {/* Subtle architectural background grid */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-50 z-0" aria-hidden="true" />

      {/* Single-accent interactive particle network */}
      <ParticleBackground />

      <div className="relative z-10">
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <About />
          <Skills />
          <Projects onSelectProject={setSelectedProject} />
          <Achievements />
          <Contact onNotify={showToast} />
        </main>

        <Footer />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Toast Notification */}
      <div
        aria-live="polite"
        className={`fixed bottom-6 right-6 z-[120] transition-all duration-200 ${
          toast
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-3 opacity-0 pointer-events-none'
        }`}
      >
        {toast && (
          <div className="flex items-center gap-2.5 rounded-xl glass-panel-strong border-sky-400/30 px-4 py-3 text-sm text-white">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
            <span>{toast}</span>
          </div>
        )}
      </div>
    </div>
  )
}
