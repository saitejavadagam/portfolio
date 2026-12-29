import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export default function ThreeHeroScene() {
  const containerRef = useRef(null)
  const [fallback, setFallback] = useState(false)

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

    // Minimal monochrome + single sky-blue accent wireframe geometry
    const outerWireGeo = new THREE.IcosahedronGeometry(2.1, 1)
    const outerWireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    })
    const outerWire = new THREE.Mesh(outerWireGeo, outerWireMat)
    root.add(outerWire)

    const innerWireGeo = new THREE.OctahedronGeometry(1.15, 0)
    const innerWireMat = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    })
    const innerWire = new THREE.Mesh(innerWireGeo, innerWireMat)
    root.add(innerWire)

    // Subtle vertex dots on the outer mesh
    const dotsMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.075,
      transparent: true,
      opacity: 0.65,
    })
    const dots = new THREE.Points(outerWireGeo, dotsMat)
    root.add(dots)

    // Single subtle tilted ring
    const ringGeo = new THREE.TorusGeometry(2.45, 0.008, 12, 96)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.32,
    })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI * 0.42
    ring.rotation.y = Math.PI * 0.16
    root.add(ring)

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
      const elapsed = clock.getElapsedTime()
      const factor = prefersReducedMotion ? 0 : 1

      outerWire.rotation.y = elapsed * 0.08 * factor
      outerWire.rotation.x = elapsed * 0.04 * factor
      dots.rotation.y = outerWire.rotation.y
      dots.rotation.x = outerWire.rotation.x

      innerWire.rotation.y = -elapsed * 0.12 * factor
      innerWire.rotation.z = elapsed * 0.05 * factor

      ring.rotation.z = elapsed * 0.04 * factor

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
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
      className="h-full w-full min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] select-none"
      aria-hidden="true"
    />
  )
}
