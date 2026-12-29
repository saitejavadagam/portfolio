import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export default function ThreeHeroScene() {
  const containerRef = useRef(null)
  const [fallback, setFallback] = useState(false)
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setFallback(true)
      return
    }

    const width = container.clientWidth || 440
    const height = container.clientHeight || 440

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    camera.position.set(0, 0, 7.2)

    const root = new THREE.Group()
    scene.add(root)

    // Minimal single-accent wireframe globe
    const outerWireGeo = new THREE.IcosahedronGeometry(2.1, 1)
    const outerWireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.36,
    })
    const outerWire = new THREE.Mesh(outerWireGeo, outerWireMat)
    root.add(outerWire)

    const innerWireGeo = new THREE.OctahedronGeometry(1.15, 0)
    const innerWireMat = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    })
    const innerWire = new THREE.Mesh(innerWireGeo, innerWireMat)
    root.add(innerWire)

    // Crisp vertex nodes on the outer mesh
    const dotsMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.085,
      transparent: true,
      opacity: 0.85,
    })
    const dots = new THREE.Points(outerWireGeo, dotsMat)
    root.add(dots)

    // Subtle tilted equatorial ring
    const ringGeo = new THREE.TorusGeometry(2.45, 0.01, 12, 96)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.4,
    })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI * 0.42
    ring.rotation.y = Math.PI * 0.16
    root.add(ring)

    // Interactive rotation state (drag with inertia + subtle mouse parallax)
    let isDragging = false
    let lastX = 0
    let lastY = 0
    let velX = 0
    let velY = 0
    let dragRotX = 0
    let dragRotY = 0
    let pointerNormX = 0
    let pointerNormY = 0
    let smoothHoverX = 0
    let smoothHoverY = 0

    const dom = renderer.domElement
    dom.style.touchAction = 'none'

    const onPointerDown = (e) => {
      isDragging = true
      setDragging(true)
      lastX = e.clientX
      lastY = e.clientY
      velX = 0
      velY = 0
      if (dom.setPointerCapture) {
        try {
          dom.setPointerCapture(e.pointerId)
        } catch {
          // ignore if pointer capture unsupported
        }
      }
    }

    const onPointerMoveCanvas = (e) => {
      if (!isDragging) return
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      lastX = e.clientX
      lastY = e.clientY
      velY = dx * 0.008
      velX = dy * 0.008
      dragRotY += velY
      dragRotX += velX
    }

    const onPointerUp = (e) => {
      if (!isDragging) return
      isDragging = false
      setDragging(false)
      if (dom.releasePointerCapture) {
        try {
          dom.releasePointerCapture(e.pointerId)
        } catch {
          // ignore
        }
      }
    }

    const onWindowPointerMove = (e) => {
      pointerNormX = (e.clientX / window.innerWidth) * 2 - 1
      pointerNormY = (e.clientY / window.innerHeight) * 2 - 1
    }

    dom.addEventListener('pointerdown', onPointerDown)
    dom.addEventListener('pointermove', onPointerMoveCanvas)
    dom.addEventListener('pointerup', onPointerUp)
    dom.addEventListener('pointercancel', onPointerUp)
    window.addEventListener('pointermove', onWindowPointerMove, { passive: true })

    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth || 400
      const h = container.clientHeight || 400
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const clock = new THREE.Clock()
    let rafId = null

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const delta = Math.min(clock.getDelta(), 0.05)
      const factor = prefersReducedMotion ? 0 : 1

      // Apply drag inertia and gentle idle spin when not dragging
      if (!isDragging) {
        dragRotY += velY + 0.16 * delta * factor
        dragRotX += velX
        velX *= 0.94
        velY *= 0.94
      }

      // Smooth subtle mouse-follow tilt across the viewport
      smoothHoverX += (pointerNormY * 0.25 - smoothHoverX) * 0.05
      smoothHoverY += (pointerNormX * 0.35 - smoothHoverY) * 0.05

      root.rotation.y = dragRotY + smoothHoverY
      root.rotation.x = dragRotX + smoothHoverX

      innerWire.rotation.y -= 0.22 * delta * factor
      innerWire.rotation.z += 0.08 * delta * factor
      ring.rotation.z += 0.06 * delta * factor

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      dom.removeEventListener('pointerdown', onPointerDown)
      dom.removeEventListener('pointermove', onPointerMoveCanvas)
      dom.removeEventListener('pointerup', onPointerUp)
      dom.removeEventListener('pointercancel', onPointerUp)
      window.removeEventListener('pointermove', onWindowPointerMove)
      resizeObserver.disconnect()
      outerWireGeo.dispose()
      outerWireMat.dispose()
      innerWireGeo.dispose()
      innerWireMat.dispose()
      dotsMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      renderer.dispose()
    }
  }, [])

  if (fallback) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-56 w-56 rounded-full border border-slate-700/60" />
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={`h-full w-full min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] select-none ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      aria-label="Interactive 3D wireframe globe — drag to rotate"
    />
  )
}
