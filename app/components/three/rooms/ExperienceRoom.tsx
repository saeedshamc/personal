'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, Html } from '@react-three/drei'
import * as THREE from 'three'
import { experiences } from '@/data/experience'

interface ExperienceRoomProps {
  position: [number, number, number]
}

export default function ExperienceRoom({ position }: ExperienceRoomProps) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.06) * 0.1
    }
  })

  return (
    <group position={position} ref={groupRef}>
      {/* Room title */}
      <Text
        position={[0, 6, 0]}
        fontSize={1}
        color="#3b82f6"
        anchorX="center"
        anchorY="middle"
      >
        Experience
      </Text>

      {/* Experience cards in 3D */}
      {experiences.map((exp, i) => {
        const angle = (i / Math.max(experiences.length, 1)) * Math.PI * 2
        const radius = 3
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const y = 1 - i * 1.5

        return (
          <Float key={i} speed={1 + i * 0.2} rotationIntensity={0.3} floatIntensity={0.3}>
            <group position={[x, y, z]}>
              <mesh>
                <boxGeometry args={[3, 2.5, 0.2]} />
                <meshStandardMaterial
                  color="#1e293b"
                  emissive="#3b82f6"
                  emissiveIntensity={0.2}
                  metalness={0.6}
                  roughness={0.4}
                />
              </mesh>
              <Text
                position={[0, 0.8, 0.15]}
                fontSize={0.2}
                color="#3b82f6"
                anchorX="center"
                anchorY="middle"
                maxWidth={2.5}
              >
                {exp.title}
              </Text>
              <Text
                position={[0, 0.4, 0.15]}
                fontSize={0.12}
                color="#94a3b8"
                anchorX="center"
                anchorY="middle"
                maxWidth={2.5}
              >
                {exp.company}
              </Text>
              <Text
                position={[0, 0, 0.15]}
                fontSize={0.1}
                color="#64748b"
                anchorX="center"
                anchorY="middle"
                maxWidth={2.5}
              >
                {exp.period}
              </Text>
            </group>
          </Float>
        )
      })}

      {/* Central info */}
      <Html
        position={[0, -3, 0]}
        center
        transform
        style={{ pointerEvents: 'none' }}
      >
        <div className="bg-dark-800/90 backdrop-blur-md border border-primary-500/50 rounded-lg p-6 max-w-[400px] shadow-2xl">
          <p className="text-gray-300 text-center">
            Professional journey and contributions to innovative projects
          </p>
        </div>
      </Html>
    </group>
  )
}

