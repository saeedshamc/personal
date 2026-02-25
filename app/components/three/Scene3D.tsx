'use client'

import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera, OrbitControls } from '@react-three/drei'
import TroikaTextConfigProvider from './TroikaTextConfigProvider'
import MainCorridor from './corridor/MainCorridor'
import Hero3DRoom from './corridor/Hero3DRoom'

export default function Scene3D() {
  const [activeSection, setActiveSection] = useState<string | null>(null)

  const handleDoorClick = (sectionId: string) => {
    setActiveSection(sectionId)
    // Scroll to section
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="fixed inset-0 -z-10">
      <TroikaTextConfigProvider>
      <Canvas gl={{ alpha: true, antialias: true }} dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 1.6, 0]} fov={75} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#3b82f6" />
        <pointLight position={[0, 10, 0]} intensity={0.5} color="#3b82f6" />

        <Suspense fallback={null}>
          <OrbitControls
            enableZoom={true}
            enablePan={true}
            minDistance={3}
            maxDistance={30}
            enableRotate={true}
            target={[0, 1.6, -15]}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 2.2}
          />
          
          {/* Hero 3D Room - Positioned at start */}
          <Hero3DRoom />
          
          {/* Main Corridor - Positioned after Hero */}
          <group position={[0, 0, -40]}>
            <MainCorridor onDoorClick={handleDoorClick} />
          </group>
        </Suspense>
      </Canvas>
      </TroikaTextConfigProvider>
    </div>
  )
}

