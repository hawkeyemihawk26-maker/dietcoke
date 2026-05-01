import { useRef, useMemo } from 'react'
import * as THREE from 'three'

export function Can(props) {
  const mesh = useRef()

  return (
    <group {...props} dispose={null} scale={1.1}>
      {/* ── Main can body ── */}
      <mesh ref={mesh} castShadow>
        <cylinderGeometry args={[1, 1, 3, 64, 1]} />
        <meshPhysicalMaterial
          color="#C8C8C8"
          metalness={0.95}
          roughness={0.06}
          clearcoat={1.0}
          clearcoatRoughness={0.08}
          reflectivity={1.0}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* ── Red branding band ── */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[1.008, 1.008, 1.2, 64, 1, true]} />
        <meshPhysicalMaterial
          color="#EE1B2E"
          metalness={0.6}
          roughness={0.2}
          clearcoat={0.5}
          clearcoatRoughness={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* ── "DIET COKE" text band — white stripe on red band ── */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[1.012, 1.012, 0.18, 64, 1, true]} />
        <meshStandardMaterial color="#FFFFFF" metalness={0.3} roughness={0.4} side={THREE.DoubleSide} />
      </mesh>

      {/* ── Silver accent line above red band ── */}
      <mesh position={[0, 0.66, 0]}>
        <cylinderGeometry args={[1.01, 1.01, 0.02, 64, 1, true]} />
        <meshStandardMaterial color="#999999" metalness={1} roughness={0.1} side={THREE.DoubleSide} />
      </mesh>

      {/* ── Silver accent line below red band ── */}
      <mesh position={[0, -0.56, 0]}>
        <cylinderGeometry args={[1.01, 1.01, 0.02, 64, 1, true]} />
        <meshStandardMaterial color="#999999" metalness={1} roughness={0.1} side={THREE.DoubleSide} />
      </mesh>

      {/* ── Top tapered cap ── */}
      <mesh position={[0, 1.55, 0]}>
        <cylinderGeometry args={[0.85, 1, 0.12, 64]} />
        <meshPhysicalMaterial
          color="#B8B8B8"
          metalness={0.98}
          roughness={0.05}
          clearcoat={1}
          envMapIntensity={1.8}
        />
      </mesh>

      {/* ── Top rim ── */}
      <mesh position={[0, 1.65, 0]}>
        <torusGeometry args={[0.85, 0.03, 16, 64]} />
        <meshPhysicalMaterial
          color="#AAAAAA"
          metalness={0.98}
          roughness={0.04}
          clearcoat={1}
          envMapIntensity={2}
        />
      </mesh>

      {/* ── Pull tab ── */}
      <group position={[0, 1.68, 0]} rotation={[-0.1, 0, 0]}>
        <mesh position={[0, 0.02, 0.15]}>
          <boxGeometry args={[0.18, 0.015, 0.35]} />
          <meshPhysicalMaterial color="#AAAAAA" metalness={0.98} roughness={0.04} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0.03, 0.35]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.07, 0.015, 8, 24]} />
          <meshPhysicalMaterial color="#BBBBBB" metalness={0.98} roughness={0.04} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0.02, -0.02]}>
          <cylinderGeometry args={[0.04, 0.04, 0.02, 16]} />
          <meshPhysicalMaterial color="#999999" metalness={0.98} roughness={0.04} />
        </mesh>
      </group>

      {/* ── Bottom concave dome ── */}
      <mesh position={[0, -1.55, 0]}>
        <cylinderGeometry args={[1, 0.88, 0.12, 64]} />
        <meshPhysicalMaterial
          color="#A0A0A0"
          metalness={0.98}
          roughness={0.04}
          clearcoat={1}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* ── Condensation droplets ── */}
      {Array.from({ length: 20 }, (_, i) => {
        const golden = (1 + Math.sqrt(5)) / 2
        const angle = i * golden * 2.4
        const y = (i / 20) * 2.6 - 1.3
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 1.03, y, Math.sin(angle) * 1.03]}
            scale={0.012 + (i % 5) * 0.005}
          >
            <sphereGeometry args={[1, 8, 6]} />
            <meshPhysicalMaterial
              color="#ffffff"
              transmission={0.9}
              thickness={0.2}
              roughness={0.02}
              ior={1.33}
              transparent
              opacity={0.7}
            />
          </mesh>
        )
      })}
    </group>
  )
}
