'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float } from '@react-three/drei'
import * as THREE from 'three'

interface HeroRoomProps {
  position: [number, number, number]
}

export default function HeroRoom({ position }: HeroRoomProps) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
    }
  })

  return (
    <group position={position} ref={groupRef}>
      {/* Room walls - subtle grid */}
      <mesh position={[0, 0, -5]} rotation={[0, 0, 0]}>
        <planeGeometry args={[20, 15]} />
        <meshStandardMaterial
          color="#0f172a"
          transparent
          opacity={0.3}
          wireframe
        />
      </mesh>

      {/* Main title */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Text
          position={[0, 3, 0]}
          fontSize={1.5}
          color="#3b82f6"
          anchorX="center"
          anchorY="middle"
        >
          Software Engineer
        </Text>
      </Float>

      {/* Subtitle */}
      <Text
        position={[0, 1, 0]}
        fontSize={0.6}
        color="#94a3b8"
        anchorX="center"
        anchorY="middle"
        maxWidth={8}
      >
        Highly motivated and hardworking software engineer
      </Text>

      {/* Floating code symbols around */}
      {Array.from({ length: 20 }).map((_, i) => {
        const angle = (i / 20) * Math.PI * 2
        const radius = 4 + Math.random() * 2
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const y = (Math.random() - 0.5) * 3

        return (
          <Float
            key={i}
            speed={1 + Math.random()}
            rotationIntensity={1}
            floatIntensity={0.5}
          >
            <Text
              position={[x, y, z]}
              fontSize={0.2}
              color="#64748b"
              anchorX="center"
              anchorY="middle"
            >
              {['<', '/', '>', '{', '}', '(', ')', ';'][Math.floor(Math.random() * 8)]}
            </Text>
          </Float>
        )
      })}

      {/* Glowing particles */}
      {Array.from({ length: 30 }).map((_, i) => {
        const angle = (i / 30) * Math.PI * 2
        const radius = 6
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const y = (Math.random() - 0.5) * 4

        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial
              color="#3b82f6"
              emissive="#1e40af"
              emissiveIntensity={1}
            />
          </mesh>
        )
      })}
    </group>
  )
}

