import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { vertexShader, fragmentShader } from './blobShaders'

function Blob() {
  const meshRef = useRef(null)
  const matRef = useRef(null)
  const targetMouse = useRef(new THREE.Vector2(0, 0))
  const smoothMouse = useRef(new THREE.Vector2(0, 0))
  const targetPos = useRef(new THREE.Vector2(0, 0))
  const smoothPos = useRef(new THREE.Vector2(0, 0))
  const { viewport } = useThree()

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uIntensity: { value: 1.0 },
    }),
    [],
  )

  // Window-level pointer so the sphere still tracks when the cursor is over
  // the text overlay (R3F's pointer only fires inside the canvas DOM).
  useEffect(() => {
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = -((e.clientY / window.innerHeight) * 2 - 1)
      targetMouse.current.set(x, y)
      targetPos.current.set(x, y)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useFrame((state, delta) => {
    if (!meshRef.current || !matRef.current) return
    const t = state.clock.elapsedTime
    const dt = Math.min(delta, 0.05)

    smoothMouse.current.lerp(targetMouse.current, Math.min(dt * 3.5, 1))
    smoothPos.current.lerp(targetPos.current, Math.min(dt * 3.2, 1))

    matRef.current.uniforms.uTime.value = t
    matRef.current.uniforms.uMouse.value.copy(smoothMouse.current)

    // Translate the whole sphere with the cursor — moves as one piece.
    meshRef.current.position.x = smoothPos.current.x * 0.9
    meshRef.current.position.y = smoothPos.current.y * 0.55

    // Slow ambient rotation only — no cursor-driven tilt now that the body moves.
    meshRef.current.rotation.y = t * 0.18
    meshRef.current.rotation.x = Math.sin(t * 0.22) * 0.18
  })

  // Scale the sphere to fit the viewport gracefully on small screens
  const scale = Math.min(1, viewport.width / 6) * 0.75

  return (
    <group scale={scale}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.4, 64]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
        />
      </mesh>
      {/* faint outer ring particles for atmosphere */}
      <Sparkles
        count={120}
        scale={[6, 4, 4]}
        size={2}
        speed={0.25}
        color="#C8FF3D"
        opacity={0.65}
      />
      <Sparkles
        count={80}
        scale={[8, 5, 5]}
        size={1.4}
        speed={0.15}
        color="#FF5C8A"
        opacity={0.5}
      />
    </group>
  )
}

export default function HeroBlob() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 4], fov: 38 }}
    >
      <ambientLight intensity={0.6} />
      <Blob />
    </Canvas>
  )
}
