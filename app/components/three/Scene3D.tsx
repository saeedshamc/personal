'use client'

import { Suspense, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ScrollControls, Scroll, useScroll, PerspectiveCamera, Environment } from '@react-three/drei'
import * as THREE from 'three'
import HeroRoom from './rooms/HeroRoom'
import SkillsRoom from './rooms/SkillsRoom'
import AboutRoom from './rooms/AboutRoom'
import ExperienceRoom from './rooms/ExperienceRoom'
import ProjectsRoom from './rooms/ProjectsRoom'
import ContactRoom from './rooms/ContactRoom'

function CameraController() {
  const { camera } = useThree()
  const scroll = useScroll()

  useFrame(() => {
    const offset = scroll.offset
    const sections = 6 // تعداد بخش‌ها
    
    // محاسبه موقعیت دوربین بر اساس اسکرول
    const sectionIndex = Math.min(Math.floor(offset * sections), sections - 1)
    const sectionProgress = (offset * sections) % 1

    // حرکت دوربین بین اتاق‌ها
    const roomDistance = 15
    const targetZ = -sectionIndex * roomDistance
    const currentZ = camera.position.z

    // Smooth camera transition
    camera.position.z = THREE.MathUtils.lerp(currentZ, targetZ, 0.1)
    camera.position.y = Math.sin(sectionProgress * Math.PI) * 1.5
    camera.lookAt(0, camera.position.y, targetZ)
  })

  return null
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas gl={{ alpha: true, antialias: true }} dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 0]} fov={75} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#3b82f6" />
        <pointLight position={[0, 10, 0]} intensity={0.5} color="#3b82f6" />

        <Suspense fallback={null}>
          <ScrollControls pages={6} damping={0.25}>
            <CameraController />
            
            <Scroll>
              {/* Room 1: Hero */}
              <HeroRoom position={[0, 0, 0]} />
              
              {/* Room 2: About */}
              <AboutRoom position={[0, 0, -15]} />
              
              {/* Room 3: Skills */}
              <SkillsRoom position={[0, 0, -30]} />
              
              {/* Room 4: Experience */}
              <ExperienceRoom position={[0, 0, -45]} />
              
              {/* Room 5: Projects */}
              <ProjectsRoom position={[0, 0, -60]} />
              
              {/* Room 6: Contact */}
              <ContactRoom position={[0, 0, -75]} />
            </Scroll>
          </ScrollControls>
        </Suspense>
      </Canvas>
    </div>
  )
}

