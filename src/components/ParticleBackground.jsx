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
            distance: 150,
            links: {
              opacity: 0.28,
              color: '#38bdf8',
            },
          },
          push: {
            quantity: 1,
          },
        },
      },
      particles: {
        number: {
          value: 42,
          density: {
            enable: true,
            width: 1200,
            height: 800,
          },
        },
        color: {
          value: ['#38bdf8', '#64748b'],
        },
        links: {
          enable: true,
          distance: 140,
          color: '#64748b',
          opacity: 0.14,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.45,
          direction: 'none',
          random: true,
          straight: false,
          outModes: {
            default: 'out',
          },
        },
        opacity: {
          value: { min: 0.15, max: 0.4 },
        },
        shape: {
          type: 'circle',
        },
        size: {
          value: { min: 1.2, max: 2.2 },
        },
      },
    }),
    []
  )

  if (!ready) return null

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
      aria-hidden="true"
    >
      <Particles id="portfolio-particles" className="h-full w-full" options={options} />
    </div>
  )
}
