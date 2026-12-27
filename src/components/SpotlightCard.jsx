import { useRef } from 'react'

export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(56, 189, 248, 0.14)',
  tilt = false,
  tiltIntensity = 6,
  ...props
}) {
  const ref = useRef(null)

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)

    if (tilt) {
      const px = x / rect.width - 0.5
      const py = y / rect.height - 0.5
      const rotX = (-py * tiltIntensity).toFixed(2)
      const rotY = (px * tiltIntensity).toFixed(2)
      el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`
    }
  }

  const handleMouseLeave = () => {
    const el = ref.current
    if (!el) return
    if (tilt) {
      el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
    }
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ '--spot-color': spotlightColor }}
      className={`spotlight-card ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
