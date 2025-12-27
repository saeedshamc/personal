'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, Html } from '@react-three/drei'
import * as THREE from 'three'

interface AboutRoomProps {
  position: [number, number, number]
}

export default function AboutRoom({ position }: AboutRoomProps) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.08) * 0.1
    }
  })

  const qualities = [
    { icon: '📚', title: 'Continuous Learning' },
    { icon: '🧩', title: 'Problem Solving' },
    { icon: '🤝', title: 'Team Collaboration' },
    { icon: '✨', title: 'Code Quality' },
  ]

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
        About Me
      </Text>

      {/* Floating quality cards */}
      {qualities.map((quality, i) => {
        const angle = (i / qualities.length) * Math.PI * 2
        const radius = 3
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const y = 2

        return (
          <Float key={i} speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <group position={[x, y, z]}>
              <mesh>
                <boxGeometry args={[1.5, 1.5, 0.1]} />
                <meshStandardMaterial
                  color="#1e293b"
                  emissive="#3b82f6"
                  emissiveIntensity={0.3}
                  metalness={0.7}
                  roughness={0.3}
                />
              </mesh>
              <Text
                position={[0, 0, 0.1]}
                fontSize={0.3}
                color="#ffffff"
                anchorX="center"
                anchorY="middle"
              >
                {quality.icon}
              </Text>
              <Text
                position={[0, -0.8, 0.1]}
                fontSize={0.12}
                color="#94a3b8"
                anchorX="center"
                anchorY="middle"
                maxWidth={1.2}
              >
                {quality.title}
              </Text>
            </group>
          </Float>
        )
      })}

      {/* Central text panel */}
      <Html
        position={[0, -2, 0]}
        center
        transform
        style={{ pointerEvents: 'none' }}
      >
        <div className="bg-dark-800/90 backdrop-blur-md border border-primary-500/50 rounded-lg p-6 max-w-[500px] shadow-2xl">
          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            I am a highly motivated and hardworking software engineer with a
            strong passion for personal growth and self-development.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            Always learning, always improving, and always ready for the next challenge.
          </p>
        </div>
      </Html>

      {/* Ambient particles */}
      {Array.from({ length: 20 }).map((_, i) => {
        const angle = (i / 20) * Math.PI * 2
        const radius = 5
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const y = (Math.random() - 0.5) * 4

        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshStandardMaterial
              color="#3b82f6"
              emissive="#1e40af"
              emissiveIntensity={0.8}
              transparent
              opacity={0.6}
            />
          </mesh>
        )
      })}
    </group>
  )
}

