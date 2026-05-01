import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'

// Individual animated bubble
function Bubble({ position, speed, size, delay }) {
  const ref = useRef()
  const startY = position[1]

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.getElapsedTime() + delay
    ref.current.position.y = startY + Math.sin(t * speed) * 0.8 + t * speed * 0.05
    ref.current.position.x = position[0] + Math.sin(t * 0.5 + delay) * 0.3
    ref.current.position.z = position[2] + Math.cos(t * 0.4 + delay) * 0.2

    // Reset when too high
    if (ref.current.position.y > 5) {
      ref.current.position.y = -5
    }

    // Pulsing scale
    const s = size * (1 + Math.sin(t * 2 + delay) * 0.15)
    ref.current.scale.setScalar(s)
  })

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshPhysicalMaterial
        color="#ff3344"
        transmission={0.85}
        thickness={0.5}
        roughness={0.05}
        ior={1.5}
        metalness={0.1}
        transparent
        opacity={0.6}
        envMapIntensity={2}
      />
    </mesh>
  )
}

// Fizz particles
function FizzParticles({ count = 80 }) {
  const ref = useRef()

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 8
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
    return arr
  }, [count])

  const speeds = useMemo(() => {
    return Array.from({ length: count }, () => 0.3 + Math.random() * 0.8)
  }, [count])

  useFrame((state) => {
    if (!ref.current) return
    const posAttr = ref.current.geometry.attributes.position
    const t = state.clock.getElapsedTime()

    for (let i = 0; i < count; i++) {
      let y = posAttr.getY(i) + speeds[i] * 0.02
      if (y > 5) y = -5
      posAttr.setY(i, y)
      posAttr.setX(i, posAttr.getX(i) + Math.sin(t + i) * 0.001)
    }
    posAttr.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#ff4455"
        size={0.04}
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

function FlavorScene() {
  // Generate bubble data
  const bubbles = useMemo(() => {
    return Array.from({ length: 15 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 4,
      ],
      speed: 0.3 + Math.random() * 0.6,
      size: 0.08 + Math.random() * 0.18,
      delay: Math.random() * 10,
    }))
  }, [])

  return (
    <>
      <color attach="background" args={['#080808']} />
      <fog attach="fog" args={['#080808', 5, 15]} />

      {bubbles.map((b, i) => (
        <Bubble key={i} {...b} />
      ))}

      <FizzParticles count={120} />

      {/* Ambient red glow */}
      <pointLight position={[0, 0, 0]} intensity={3} color="#EE1B2E" distance={10} />
      <pointLight position={[3, -2, 2]} intensity={1.5} color="#ff6677" distance={8} />
      <pointLight position={[-3, 2, -2]} intensity={1} color="#ff3344" distance={8} />
      <ambientLight intensity={0.05} />
    </>
  )
}

export function FlavorBurstScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      >
        <FlavorScene />
      </Canvas>
    </div>
  )
}
