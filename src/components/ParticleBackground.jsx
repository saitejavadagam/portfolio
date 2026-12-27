import { useEffect, useMemo, useState } from 'react'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'

export default function ParticleBackground() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let mounted = true
    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    }).then(() => {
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
            distance: 170,
            links: {
              opacity: 0.48,
              color: '#38bdf8',
            },
          },
          push: {
            quantity: 2,
          },
        },
      },
      particles: {
        number: {
          value: 58,
          density: {
            enable: true,
            width: 1200,
            height: 800,
          },
        },
        color: {
          value: ['#38bdf8', '#10b981', '#94a3b8'],
        },
        links: {
          enable: true,
          distance: 145,
          color: '#38bdf8',
          opacity: 0.14,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.65,
          direction: 'none',
          random: true,
          straight: false,
          outModes: {
            default: 'out',
          },
        },
        opacity: {
          value: { min: 0.18, max: 0.55 },
          animation: {
            enable: true,
            speed: 0.7,
            sync: false,
          },
        },
        shape: {
          type: 'circle',
        },
        size: {
          value: { min: 1.2, max: 2.8 },
        },
      },
    }),
    []
  )

  if (!ready) return null

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
      aria-hidden="true"
    >
      <Particles id="portfolio-particles" className="h-full w-full" options={options} />
    </div>
  )
}
