'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, Html } from '@react-three/drei'
import * as THREE from 'three'

interface ContactRoomProps {
  position: [number, number, number]
}

export default function ContactRoom({ position }: ContactRoomProps) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.1
    }
  })

  const socialLinks = [
    { name: 'GitHub', icon: '💻', color: '#ffffff' },
    { name: 'LinkedIn', icon: '💼', color: '#0ea5e9' },
    { name: 'Email', icon: '✉️', color: '#f59e0b' },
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
        Get In Touch
      </Text>

      {/* Social links in 3D */}
      {socialLinks.map((link, i) => {
        const angle = (i / socialLinks.length) * Math.PI * 2
        const radius = 3
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const y = 2

        return (
          <Float key={i} speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <group position={[x, y, z]}>
              <mesh>
                <torusGeometry args={[0.5, 0.1, 16, 32]} />
                <meshStandardMaterial
                  color={link.color}
                  emissive={link.color}
                  emissiveIntensity={0.5}
                  metalness={0.8}
                  roughness={0.2}
                />
              </mesh>
              <Text
                position={[0, -1, 0]}
                fontSize={0.15}
                color="#94a3b8"
                anchorX="center"
                anchorY="middle"
              >
                {link.name}
              </Text>
            </group>
          </Float>
        )
      })}

      {/* Contact info panel */}
      <Html
        position={[0, -2, 0]}
        center
        transform
        style={{ pointerEvents: 'none' }}
      >
        <div className="bg-dark-800/90 backdrop-blur-md border border-primary-500/50 rounded-lg p-6 max-w-[400px] shadow-2xl text-center">
          <p className="text-gray-300 text-lg mb-4">
            Let&apos;s work together!
          </p>
          <p className="text-primary-400 text-xl font-semibold">
            your.email@example.com
          </p>
        </div>
      </Html>

      {/* Glowing particles */}
      {Array.from({ length: 30 }).map((_, i) => {
        const angle = (i / 30) * Math.PI * 2
        const radius = 5
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const y = (Math.random() - 0.5) * 4

        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial
              color="#3b82f6"
              emissive="#1e40af"
              emissiveIntensity={1}
              transparent
              opacity={0.7}
            />
          </mesh>
        )
      })}
    </group>
  )
}

