import { useEffect, useMemo, useState } from 'react'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'

// Cache engine initialization so React StrictMode double-mounts reuse the same promise
let engineInitPromise = null

export default function ParticleBackground() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let mounted = true
    if (!engineInitPromise) {
      engineInitPromise = initParticlesEngine(async (engine) => {
        await loadSlim(engine)
      })
    }
    engineInitPromise.then(() => {
      if (mounted) setReady(true)
    })
    return () => {
      mounted = false
    }
  }, [])

  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      background: { color: { value: 'transparent' } },
      interactivity: {
        detectsOn: 'window',
        events: {
          onHover: {
            enable: true,
            mode: 'grab',
          },
          onClick: {
            enable: true,
            mode: 'push',
          },
          resize: { enable: true },
        },
        modes: {
          grab: {
            distance: 185,
            links: {
              opacity: 0.65,
              color: '#7dd3fc',
            },
          },
          push: {
            quantity: 2,
          },
        },
      },
      particles: {
        number: {
          value: 68,
          density: {
            enable: true,
            width: 1200,
            height: 800,
          },
        },
        color: {
          value: ['#7dd3fc', '#38bdf8', '#94a3b8'],
        },
        links: {
          enable: true,
          distance: 155,
          color: '#7dd3fc',
          opacity: 0.28,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.6,
          direction: 'none',
          random: true,
          straight: false,
          outModes: {
            default: 'out',
          },
        },
        opacity: {
          value: { min: 0.35, max: 0.72 },
          animation: {
            enable: true,
            speed: 0.6,
            sync: false,
          },
        },
        shape: {
          type: 'circle',
        },
        size: {
          value: { min: 1.5, max: 3 },
        },
      },
    }),
    []
  )

  if (!ready) return null

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1]"
      aria-hidden="true"
    >
      <Particles
        id="portfolio-particles"
        className="absolute inset-0 h-full w-full"
        options={options}
      />
    </div>
  )
}
