import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle2 } from 'lucide-react'
import CustomCursor from './components/CustomCursor'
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
      // Hero entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(
        '.hero-stagger',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.78, stagger: 0.1 }
      ).fromTo(
        '.hero-scene',
        { scale: 0.88, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.05, ease: 'power2.out' },
        '-=0.65'
      )

      // Section scroll-reveal animations
      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        )
      })

      // Animated GSAP metric counters
      gsap.utils.toArray('.stat-counter').forEach((el) => {
        const target = parseFloat(el.dataset.target || '0')
        const decimals = parseInt(el.dataset.decimals || '0', 10)
        const suffix = el.dataset.suffix || ''
        const obj = { val: 0 }

        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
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
    <div ref={rootRef} className="relative min-h-screen bg-[#050810] text-slate-100">
      {/* Subtle architectural background grid & gradient mesh */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-60 z-0" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-0 hero-mesh z-0" aria-hidden="true" />

      {/* Interactive particle.js / tsParticles layer */}
      <ParticleBackground />

      {/* Custom sleek magnetic cursor (desktop pointer only) */}
      <CustomCursor />

      {/* Main Content */}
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

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Toast Notification */}
      <div
        aria-live="polite"
        className={`fixed bottom-6 right-6 z-[120] transition-all duration-300 ${
          toast
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-4 opacity-0 pointer-events-none'
        }`}
      >
        {toast && (
          <div className="flex items-center gap-2.5 rounded-2xl glass-panel-strong border-emerald-400/35 px-4 py-3 text-sm text-white shadow-2xl">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>{toast}</span>
          </div>
        )}
      </div>
    </div>
  )
}
