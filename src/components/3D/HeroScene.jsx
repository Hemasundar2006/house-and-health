import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Float, OrbitControls } from '@react-three/drei'

function StethoscopeLike() {
  return (
    <group>
      <Float speed={1.2} rotationIntensity={0.7} floatIntensity={0.9}>
        <mesh position={[0, 0.15, 0]} rotation={[0.6, 0.3, 0.2]}>
          <torusKnotGeometry args={[0.55, 0.14, 180, 18]} />
          <meshStandardMaterial color="#00D4FF" metalness={0.5} roughness={0.25} emissive="#0066CC" />
        </mesh>
        <mesh position={[0.7, -0.5, 0]} rotation={[0.2, 0.6, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.35, 32]} />
          <meshStandardMaterial color="#F0F2F5" metalness={0.1} roughness={0.5} />
        </mesh>
      </Float>
    </group>
  )
}

export function HeroScene() {
  return (
    <div className="relative h-[360px] w-full overflow-hidden rounded-card bg-white/5 ring-1 ring-white/10 shadow-heavy">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_220px_at_30%_30%,rgba(0,212,255,0.20),transparent),radial-gradient(520px_220px_at_70%_60%,rgba(0,102,204,0.22),transparent)]" />
      <Canvas camera={{ position: [0, 0.6, 2.6], fov: 50 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 2, 2]} intensity={1.2} />
        <Suspense fallback={null}>
          <StethoscopeLike />
          <Environment preset="city" />
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={1.15} />
      </Canvas>
    </div>
  )
}

