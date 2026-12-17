import { useEffect, useRef, useMemo } from 'react'
import * as THREE from 'three'

interface ThreeBackgroundProps {
  className?: string
  variant?: 'hero' | 'ambient' | 'dashboard' | 'dark'
  intensity?: number
}

/**
 * Premium three.js animated background with multiple visual modes.
 * Designed for IntelCore's enterprise aesthetic — subtle, performant,
 * and brand-aligned (primary blues, metallic accents).
 */
export const ThreeBackground = ({
  className = '',
  variant = 'hero',
  intensity = 1,
}: ThreeBackgroundProps) => {
  const mountRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number>()

  // Scene objects memoized so we only create them once per mount.
  const sceneObjects = useMemo(() => {
    const scene = new THREE.Scene()

    // ---- Camera ---------------------------------------------------------
    const camera = new THREE.PerspectiveCamera(
      60,
      typeof window !== 'undefined' ? window.innerWidth / window.innerHeight : 1,
      0.1,
      1000,
    )
    camera.position.set(0, 0, 30)

    // ---- Renderer -------------------------------------------------------
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)

    // ---- Variants -------------------------------------------------------
    const particles: THREE.Points[] = []
    const lines: THREE.Line[] = []
    const orbs: THREE.Mesh[] = []
    const ambientOrbs: THREE.Mesh[] = []

    const primaryColor = new THREE.Color(0x0c90e9)   // primary-500
    const accentColor = new THREE.Color(0x015aa2)    // primary-700
    const metallicColor = new THREE.Color(0x64748b)  // metallic-500

    if (variant === 'hero' || variant === 'ambient') {
      /* --- Floating particle field (hero/ambient) --- */
      const count = Math.floor(3000 * intensity)
      const geometry = new THREE.BufferGeometry()
      const positions = new Float32Array(count * 3)
      const sizes = new Float32Array(count)
      const alphas = new Float32Array(count)
      const hues = new Float32Array(count)

      for (let i = 0; i < count; i += 1) {
        const radius = 12 + Math.random() * 28
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)

        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
        positions[i * 3 + 2] = radius * Math.cos(phi)

        sizes[i] = 0.5 + Math.random() * 1.5
        alphas[i] = 0.1 + Math.random() * 0.4
        hues[i] = Math.random()
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
      geometry.setAttribute('alpha', new THREE.BufferAttribute(alphas, 1))
      geometry.setAttribute('hue', new THREE.BufferAttribute(hues, 1))

      const material = new THREE.PointsMaterial({
        size: 1,
        vertexColors: false,
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      })

      const shaderMaterial = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPrimary: { value: primaryColor },
          uAccent: { value: accentColor },
          uIntensity: { value: intensity },
          uVariant: { value: variant === 'hero' ? 1.0 : 0.5 },
        },
        vertexShader: `
          attribute float size;
          attribute float alpha;
          attribute float hue;
          uniform float uTime;
          uniform float uIntensity;
          uniform float uVariant;
          varying float vAlpha;
          varying float vHue;
          varying float vSize;
          void main() {
            vAlpha = alpha;
            vHue = hue;
            vSize = size;
            vec3 pos = position;
            // Slow orbital drift
            float angle = uTime * 0.05 * uIntensity + length(position) * 0.1;
            float c = cos(angle), s = sin(angle);
            mat2 rot = mat2(c, -s, s, c);
            pos.xz = rot * pos.xz;
            pos.y += sin(uTime * 0.3 + hue * 10.0) * 0.3 * uIntensity;
            vec4 mv = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = size * (300.0 / -mv.z) * uIntensity;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          uniform vec3 uPrimary;
          uniform vec3 uAccent;
          uniform float uVariant;
          varying float vAlpha;
          varying float vHue;
          varying float vSize;
          void main() {
            float dist = length(gl_PointCoord - 0.5);
            if (dist > 0.5) discard;
            float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
            vec3 color = mix(uPrimary, uAccent, vHue * uVariant);
            gl_FragColor = vec4(color, alpha);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })

      const points = new THREE.Points(geometry, shaderMaterial)
      scene.add(points)
      particles.push(points)
    }

    if (variant === 'hero' || variant === 'dashboard') {
      /* --- Flowing connection lines (hero/dashboard) --- */
      const lineCount = Math.floor(60 * intensity)
      const nodeCount = 12

      // Generate fixed nodes
      const nodes = Array.from({ length: nodeCount }, () => ({
        x: (Math.random() - 0.5) * 40,
        y: (Math.random() - 0.5) * 40,
        z: (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 0.02,
        vy: (Math.random() - 0.5) * 0.02,
        vz: (Math.random() - 0.5) * 0.02,
      }))

      for (let i = 0; i < lineCount; i += 1) {
        const geometry = new THREE.BufferGeometry()
        const positions = new Float32Array(nodeCount * 3)
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

        const material = new THREE.LineBasicMaterial({
          color: variant === 'hero' ? 0x0c90e9 : 0x64748b,
          transparent: true,
          opacity: variant === 'hero' ? 0.15 : 0.08,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })

        const line = new THREE.Line(geometry, material)
        line.userData = { nodes, offset: Math.random() * Math.PI * 2 }
        scene.add(line)
        lines.push(line)
      }
    }

    if (variant === 'hero' || variant === 'dark') {
      /* --- Glowing ambient orbs (hero/dark) --- */
      const orbCount = variant === 'hero' ? 3 : 5
      for (let i = 0; i < orbCount; i += 1) {
        const geometry = new THREE.SphereGeometry(1, 32, 32)
        const material = new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? primaryColor : accentColor,
          transparent: true,
          opacity: 0.08,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.BackSide,
        })
        const mesh = new THREE.Mesh(geometry, material)
        mesh.scale.setScalar(8 + i * 4)
        mesh.position.set(
          (Math.random() - 0.5) * 30,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 30,
        )
        mesh.userData = {
          baseScale: mesh.scale.x,
          phase: Math.random() * Math.PI * 2,
          speed: 0.15 + Math.random() * 0.1,
        }
        scene.add(mesh)
        orbs.push(mesh)
      }
    }

    return { scene, camera, renderer, particles, lines, orbs, nodes: lines[0]?.userData?.nodes }
  }, [variant, intensity])

  useEffect(() => {
    if (!mountRef.current) return

    const { scene, camera, renderer, particles, lines, orbs, nodes } = sceneObjects

    mountRef.current.appendChild(renderer.domElement)
    renderer.domElement.style.position = 'absolute'
    renderer.domElement.style.inset = '0'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.pointerEvents = 'none'
    renderer.domElement.style.zIndex = '0'

    let time = 0

    const animate = () => {
      time += 1 / 60
      animationRef.current = requestAnimationFrame(animate)

      // Update particle shaders
      particles.forEach((p) => {
        if (p.material instanceof THREE.ShaderMaterial) {
          p.material.uniforms.uTime.value = time
        }
      })

      // Update flowing lines
      if (nodes) {
        // Drift nodes slowly
        nodes.forEach((n: { x: number; y: number; z: number; vx: number; vy: number; vz: number }) => {
          n.x += n.vx
          n.y += n.vy
          n.z += n.vz
          // Boundary bounce
          if (Math.abs(n.x) > 25) n.vx *= -1
          if (Math.abs(n.y) > 25) n.vy *= -1
          if (Math.abs(n.z) > 25) n.vz *= -1
        })

        lines.forEach((line) => {
          const positions = line.geometry.attributes.position.array as Float32Array
          const { nodes: lineNodes, offset } = line.userData
          for (let i = 0; i < lineNodes.length; i += 1) {
            const n = lineNodes[i]
            const wave = Math.sin(time * 0.5 + i * 0.8 + offset) * 0.5
            positions[i * 3] = n.x + wave
            positions[i * 3 + 1] = n.y + wave
            positions[i * 3 + 2] = n.z
          }
          line.geometry.attributes.position.needsUpdate = true
        })
      }

      // Pulse orbs
      orbs.forEach((orb) => {
        const { baseScale, phase, speed } = orb.userData
        const scale = baseScale + Math.sin(time * speed + phase) * 1.5
        orb.scale.setScalar(scale)
        orb.rotation.y += 0.001
        orb.rotation.x += 0.0005
      })

      // Slow camera orbit
      camera.position.x = Math.sin(time * 0.05) * 2
      camera.position.y = Math.cos(time * 0.03) * 1
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }

    animate()

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
      mountRef.current?.removeChild(renderer.domElement)
      renderer.dispose()
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose()
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
          else obj.material.dispose()
        } else if (obj instanceof THREE.Points || obj instanceof THREE.Line) {
          obj.geometry.dispose()
          obj.material.dispose()
        }
      })
    }
  }, [sceneObjects])

  return <div ref={mountRef} className={`relative overflow-hidden ${className}`} />
}

export default ThreeBackground