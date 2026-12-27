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

    const width = container.clientWidth || 480
    const height = container.clientHeight || 480

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.set(0, 0.2, 7.6)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45)
    scene.add(ambientLight)

    const keyLight = new THREE.PointLight(0x38bdf8, 42, 30)
    keyLight.position.set(4.5, 4.5, 5)
    scene.add(keyLight)

    const rimLight = new THREE.PointLight(0x10b981, 34, 30)
    rimLight.position.set(-4.5, -3.5, 3)
    scene.add(rimLight)

    const warmLight = new THREE.PointLight(0xf59e0b, 18, 22)
    warmLight.position.set(0, -4, -3)
    scene.add(warmLight)

    // Master rotating group
    const root = new THREE.Group()
    scene.add(root)

    // Central core: solid translucent icosahedron + crisp wireframe cage + inner glowing nucleus
    const coreGeo = new THREE.IcosahedronGeometry(1.22, 1)
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1628,
      emissive: 0x0284c7,
      emissiveIntensity: 0.28,
      roughness: 0.22,
      metalness: 0.72,
      transparent: true,
      opacity: 0.82,
      flatShading: true,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    root.add(coreMesh)

    const wireGeo = new THREE.IcosahedronGeometry(1.48, 1)
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    })
    const wireMesh = new THREE.Mesh(wireGeo, wireMat)
    root.add(wireMesh)

    const innerGeo = new THREE.SphereGeometry(0.56, 32, 32)
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.55,
    })
    const innerMesh = new THREE.Mesh(innerGeo, innerMat)
    root.add(innerMesh)

    // Outer architectural halo wireframe
    const outerGeo = new THREE.OctahedronGeometry(2.65, 1)
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    })
    const outerMesh = new THREE.Mesh(outerGeo, outerMat)
    root.add(outerMesh)

    // Orbital rings representing distributed microservices mesh
    const ring1Geo = new THREE.TorusGeometry(2.15, 0.014, 16, 128)
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.55,
    })
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat)
    ring1.rotation.x = Math.PI * 0.36
    ring1.rotation.y = Math.PI * 0.14
    root.add(ring1)

    const ring2Geo = new THREE.TorusGeometry(2.58, 0.011, 16, 128)
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.42,
    })
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
    ring2.rotation.x = -Math.PI * 0.28
    ring2.rotation.z = Math.PI * 0.22
    root.add(ring2)

    // Satellite microservice nodes + dynamic data-link lines to center
    const nodeConfigs = [
      { radius: 2.15, angle: 0.2, speed: 0.36, color: 0x38bdf8, size: 0.16, tilt: 0.45, phase: 0 },
      { radius: 2.15, angle: 2.3, speed: 0.36, color: 0x10b981, size: 0.14, tilt: 0.45, phase: 1.4 },
      { radius: 2.15, angle: 4.4, speed: 0.36, color: 0xf59e0b, size: 0.15, tilt: 0.45, phase: 2.8 },
      { radius: 2.58, angle: 1.1, speed: -0.25, color: 0x34d399, size: 0.13, tilt: -0.52, phase: 0.7 },
      { radius: 2.58, angle: 3.1, speed: -0.25, color: 0x7dd3fc, size: 0.16, tilt: -0.52, phase: 2.2 },
      { radius: 2.58, angle: 5.0, speed: -0.25, color: 0xfbbf24, size: 0.12, tilt: -0.52, phase: 3.9 },
    ]

    const satellites = []
    const satGeo = new THREE.OctahedronGeometry(1, 0)

    nodeConfigs.forEach((cfg) => {
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.color,
        emissiveIntensity: 0.65,
        metalness: 0.5,
        roughness: 0.25,
      })
      const mesh = new THREE.Mesh(satGeo, mat)
      mesh.scale.setScalar(cfg.size)
      root.add(mesh)

      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(1, 0, 0),
      ])
      const lineMat = new THREE.LineBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.32,
      })
      const line = new THREE.Line(lineGeo, lineMat)
      root.add(line)

      satellites.push({ cfg, mesh, line, lineGeo, mat, lineMat })
    })

    // Ambient 3D starfield / data particles
    const particleCount = 260
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const palette = [
      new THREE.Color(0x38bdf8),
      new THREE.Color(0x10b981),
      new THREE.Color(0xf59e0b),
      new THREE.Color(0xe2e8f0),
    ]

    for (let i = 0; i < particleCount; i++) {
      const r = 2.8 + Math.random() * 2.9
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)

      const col = palette[i % palette.length]
      colors[i * 3] = col.r
      colors[i * 3 + 1] = col.g
      colors[i * 3 + 2] = col.b
    }

    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const starMat = new THREE.PointsMaterial({
      size: 0.042,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const stars = new THREE.Points(starGeo, starMat)
    scene.add(stars)

    // Mouse parallax tracking
    const targetMouse = { x: 0, y: 0 }
    const currentMouse = { x: 0, y: 0 }

    const onPointerMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    // Responsive resize observer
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
      const speedFactor = prefersReducedMotion ? 0.15 : 1

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.045
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.045

      root.rotation.y = elapsed * 0.14 * speedFactor + currentMouse.x * 0.45
      root.rotation.x = Math.sin(elapsed * 0.25) * 0.12 - currentMouse.y * 0.35
      root.position.y = Math.sin(elapsed * 0.9 * speedFactor) * 0.12

      coreMesh.rotation.y -= 0.005 * speedFactor
      coreMesh.rotation.x += 0.003 * speedFactor
      wireMesh.rotation.y += 0.004 * speedFactor
      wireMesh.rotation.z -= 0.002 * speedFactor
      outerMesh.rotation.y -= 0.0018 * speedFactor

      const pulse = 1 + Math.sin(elapsed * 2.2) * 0.08
      innerMesh.scale.setScalar(pulse)

      ring1.rotation.z = elapsed * 0.12 * speedFactor
      ring2.rotation.y = -elapsed * 0.1 * speedFactor

      // Update orbiting satellites and links
      satellites.forEach((sat) => {
        const { cfg, mesh, lineGeo } = sat
        const a = cfg.angle + elapsed * cfg.speed * speedFactor
        const x = Math.cos(a) * cfg.radius
        const y = Math.sin(a) * Math.sin(cfg.tilt) * cfg.radius * 0.9 + Math.sin(elapsed * 1.4 + cfg.phase) * 0.14
        const z = Math.sin(a) * Math.cos(cfg.tilt) * cfg.radius

        mesh.position.set(x, y, z)
        mesh.rotation.x += 0.02 * speedFactor
        mesh.rotation.y += 0.025 * speedFactor

        const attr = lineGeo.attributes.position
        attr.setXYZ(1, x, y, z)
        attr.needsUpdate = true
      })

      stars.rotation.y = -elapsed * 0.03 * speedFactor + currentMouse.x * 0.12
      stars.rotation.x = currentMouse.y * 0.08

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      resizeObserver.disconnect()

      coreGeo.dispose()
      coreMat.dispose()
      wireGeo.dispose()
      wireMat.dispose()
      innerGeo.dispose()
      innerMat.dispose()
      outerGeo.dispose()
      outerMat.dispose()
      ring1Geo.dispose()
      ring1Mat.dispose()
      ring2Geo.dispose()
      ring2Mat.dispose()
      satGeo.dispose()
      starGeo.dispose()
      starMat.dispose()
      satellites.forEach((s) => {
        s.lineGeo.dispose()
        s.mat.dispose()
        s.lineMat.dispose()
      })
      renderer.dispose()
    }
  }, [])

  if (fallback) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="relative h-64 w-64 rounded-full border border-sky-400/30 bg-sky-500/5 shadow-[0_0_80px_rgba(56,189,248,0.2)]">
          <div className="absolute inset-8 rounded-full border border-emerald-400/30 animate-spin [animation-duration:18s]" />
          <div className="absolute inset-16 rounded-full bg-gradient-to-br from-sky-400/30 to-emerald-400/30 blur-xl" />
        </div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full min-h-[320px] sm:min-h-[420px] lg:min-h-[500px] select-none"
      aria-label="Interactive 3D distributed microservices visualization"
    />
  )
}
