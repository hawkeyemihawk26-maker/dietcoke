import { Environment, ContactShadows } from '@react-three/drei'
import { Can } from './Can'
import { useFrame } from '@react-three/fiber'
import { useRef, Suspense } from 'react'
import * as THREE from 'three'

// ─── Scroll tracking ────────────────────────────────────────────
let scrollProgress = 0

function setupScrollTracking() {
  const update = () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop
    const docHeight = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    )
    scrollProgress = Math.max(0, Math.min(1, scrollTop / docHeight))
  }

  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update, { passive: true })
  update()
}

if (typeof window !== 'undefined') {
  if (document.readyState === 'complete') {
    setupScrollTracking()
  } else {
    window.addEventListener('load', setupScrollTracking)
  }
}

// ─── Keyframes: can position & rotation at different scroll points ──
const keyframes = [
  { pos: [0, 0, 0],       rot: [0, 0, 0.05] },
  { pos: [2.2, -0.1, 0.8], rot: [0.12, 2.5, 0.06] },
  { pos: [2.5, 0, 1],      rot: [0.08, 4.7, 0.04] },
  { pos: [0, 0.3, 0.5],    rot: [-0.05, 7, -0.04] },
  { pos: [-2, 0.2, 0.3],   rot: [-0.1, 9.4, -0.08] },
  { pos: [0, 0.6, 1.5],    rot: [0.04, 12.5, 0] },
  { pos: [0, 0, 2.5],      rot: [0, 15.7, 0] },
  { pos: [0, -0.2, 3],     rot: [-0.04, 17.3, 0.02] },
]

function smoothstep(t) {
  return t * t * (3 - 2 * t)
}

function lerpVal(a, b, t) {
  return a + (b - a) * t
}

function getTarget(progress) {
  const n = keyframes.length - 1
  const raw = progress * n
  const i = Math.min(Math.floor(raw), n - 1)
  const t = smoothstep(raw - i)
  const from = keyframes[i]
  const to = keyframes[i + 1] || from
  return {
    px: lerpVal(from.pos[0], to.pos[0], t),
    py: lerpVal(from.pos[1], to.pos[1], t),
    pz: lerpVal(from.pos[2], to.pos[2], t),
    rx: lerpVal(from.rot[0], to.rot[0], t),
    ry: lerpVal(from.rot[1], to.rot[1], t),
    rz: lerpVal(from.rot[2], to.rot[2], t),
  }
}

// ─── Animated Can that responds to scroll ───────────────────────
function AnimatedCan() {
  const group = useRef()

  useFrame((state) => {
    if (!group.current) return

    const t = state.clock.getElapsedTime()
    const target = getTarget(scrollProgress)
    const damp = 0.07

    // Continuous auto-spin so the can always rotates even at scroll=0
    const autoSpin = t * 0.15

    // Idle float on Y
    const floatY = Math.sin(t * 0.6) * 0.06

    // Smooth lerp to target
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, target.px, damp)
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, target.py + floatY, damp)
    group.current.position.z = THREE.MathUtils.lerp(group.current.position.z, target.pz, damp)

    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, target.rx, damp)
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, target.ry + autoSpin, damp)
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, target.rz, damp)
  })

  return (
    <group ref={group}>
      <Can />
    </group>
  )
}

// ─── Main scene ─────────────────────────────────────────────────
export function Experience() {
  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 10, 25]} />

      {/* The animated can — this renders instantly, no async deps */}
      <AnimatedCan />

      {/* Wrap Environment in its own Suspense so it doesn't block the can */}
      <Suspense fallback={null}>
        <Environment preset="city" environmentIntensity={0.9} />
      </Suspense>

      {/* Wrap ContactShadows in Suspense too */}
      <Suspense fallback={null}>
        <ContactShadows
          position={[0, -2.5, 0]}
          opacity={0.25}
          scale={12}
          blur={2}
          far={5}
          color="#000000"
        />
      </Suspense>

      {/* === LIGHTING — renders instantly, no async === */}
      <directionalLight position={[5, 8, 4]} intensity={3} color="#fffaf0" />
      <directionalLight position={[-5, 3, 3]} intensity={1} color="#d8e0ff" />
      <pointLight position={[-3, -3, -5]} intensity={5} color="#EE1B2E" distance={15} decay={2} />
      <pointLight position={[0, 7, -3]} intensity={2} color="#6677ff" distance={12} decay={2} />
      <ambientLight intensity={0.15} />
    </>
  )
}
