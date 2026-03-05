import React, { Suspense, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'

function GlobeMesh({ hotspots = [] }) {
  const points = useMemo(() => {
    // Convert { lat, lng } to 3D positions on unit sphere.
    return hotspots.map((h) => {
      const phi = ((90 - h.lat) * Math.PI) / 180
      const theta = ((h.lng + 180) * Math.PI) / 180
      const x = -(Math.sin(phi) * Math.cos(theta))
      const z = Math.sin(phi) * Math.sin(theta)
      const y = Math.cos(phi)
      return { x, y, z, severity: h.severity, label: h.label }
    })
  }, [hotspots])

  return (
    <group>
      <mesh>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial color="#0d1b3d" metalness={0.2} roughness={0.65} emissive="#001a33" />
      </mesh>

      {points.map((p, idx) => (
        <mesh key={idx} position={[p.x * 1.02, p.y * 1.02, p.z * 1.02]}>
          <sphereGeometry args={[0.03, 16, 16]} />
          <meshStandardMaterial
            color={p.severity === 'critical' ? '#FF6B6B' : p.severity === 'high' ? '#ff9b6b' : '#00D4FF'}
            emissive={p.severity === 'critical' ? '#FF6B6B' : '#0066CC'}
            emissiveIntensity={0.55}
          />
        </mesh>
      ))}
    </group>
  )
}

export function Globe({ hotspots }) {
  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-card bg-white/5 ring-1 ring-white/10 shadow-heavy">
      <Canvas camera={{ position: [0, 0, 2.8], fov: 50 }} dpr={[1, 2]}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[2, 2, 2]} intensity={1.4} />
        <Suspense fallback={null}>
          <GlobeMesh hotspots={hotspots} />
          <Environment preset="sunset" />
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.7} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(520px_260px_at_30%_25%,rgba(0,212,255,0.18),transparent),radial-gradient(520px_260px_at_70%_70%,rgba(255,107,107,0.12),transparent)]" />
    </div>
  )
}

