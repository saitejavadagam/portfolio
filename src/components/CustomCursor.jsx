import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(pointer: fine)')
    if (!mq.matches) return

    setEnabled(true)
    document.body.classList.add('custom-cursor-active')

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let isHovering = false
    let isDown = false
    let visible = false
    let rafId = null

    const updateHoverState = (target) => {
      if (!target || typeof target.closest !== 'function') return false
      return Boolean(
        target.closest('a, button, [role="button"], input, textarea, [data-cursor="hover"]')
      )
    }

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (!visible) {
        visible = true
        if (dotRef.current) dotRef.current.style.opacity = '1'
        if (ringRef.current) ringRef.current.style.opacity = '1'
      }
      isHovering = updateHoverState(e.target)
    }

    const onMouseDown = () => {
      isDown = true
    }

    const onMouseUp = () => {
      isDown = false
    }

    const onMouseLeave = () => {
      visible = false
      if (dotRef.current) dotRef.current.style.opacity = '0'
      if (ringRef.current) ringRef.current.style.opacity = '0'
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16

      if (dotRef.current) {
        const dotScale = isDown ? 0.6 : isHovering ? 1.6 : 1
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`
        dotRef.current.style.backgroundColor = isHovering ? '#34d399' : '#38bdf8'
      }

      if (ringRef.current) {
        const ringScale = isDown ? 0.8 : isHovering ? 1.65 : 1
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`
        ringRef.current.style.borderColor = isHovering
          ? 'rgba(52, 211, 153, 0.7)'
          : 'rgba(56, 189, 248, 0.45)'
        ringRef.current.style.backgroundColor = isHovering
          ? 'rgba(16, 185, 129, 0.08)'
          : 'transparent'
      }

      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)
    document.addEventListener('mouseleave', onMouseLeave)
    rafId = requestAnimationFrame(animate)

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('mouseleave', onMouseLeave)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  if (!enabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-9 w-9 rounded-full border border-sky-400/45 transition-[border-color,background-color,opacity] duration-200 will-change-transform"
        style={{ opacity: 0 }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.85)] transition-[background-color,opacity] duration-150 will-change-transform"
        style={{ opacity: 0 }}
      />
    </div>
  )
}
