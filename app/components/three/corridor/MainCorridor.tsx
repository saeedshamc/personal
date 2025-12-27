'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import SectionDoor from './SectionDoor'

const sections = [
  { id: 'hero', name: 'Home', color: '#3b82f6' },
  { id: 'about', name: 'About', color: '#a855f7' },
  { id: 'skills', name: 'Skills', color: '#10b981' },
  { id: 'experience', name: 'Experience', color: '#f59e0b' },
  { id: 'projects', name: 'Projects', color: '#ef4444' },
  { id: 'contact', name: 'Contact', color: '#6366f1' },
]

interface MainCorridorProps {
  onDoorClick: (sectionId: string) => void
}

export default function MainCorridor({ onDoorClick }: MainCorridorProps) {
  const corridorRef = useRef<THREE.Group>(null)

  const corridorWidth = 8
  const corridorHeight = 6
  const corridorLength = sections.length * 12 // فاصله بین درها

  useFrame(() => {
    // Subtle animations if needed
  })

  return (
    <group ref={corridorRef}>
      {/* Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, -corridorLength / 2]}
        receiveShadow
      >
        <planeGeometry args={[corridorWidth, corridorLength]} />
        <meshStandardMaterial
          color="#15151a"
          emissive="#1a1a1f"
          emissiveIntensity={0.05}
          metalness={0.2}
          roughness={0.85}
        />
      </mesh>

      {/* Ceiling */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, corridorHeight, -corridorLength / 2]}
        receiveShadow
      >
        <planeGeometry args={[corridorWidth, corridorLength]} />
        <meshStandardMaterial
          color="#2a2a35"
          emissive="#353540"
          emissiveIntensity={0.1}
          metalness={0.25}
          roughness={0.8}
        />
      </mesh>

      {/* Left Wall */}
      <mesh
        rotation={[0, Math.PI / 2, 0]}
        position={[-corridorWidth / 2, corridorHeight / 2, -corridorLength / 2]}
        receiveShadow
      >
        <planeGeometry args={[corridorLength, corridorHeight]} />
        <meshStandardMaterial
          color="#1a1a1f"
          emissive="#25252a"
          emissiveIntensity={0.08}
          metalness={0.15}
          roughness={0.75}
        />
      </mesh>

      {/* Right Wall */}
      <mesh
        rotation={[0, -Math.PI / 2, 0]}
        position={[corridorWidth / 2, corridorHeight / 2, -corridorLength / 2]}
        receiveShadow
      >
        <planeGeometry args={[corridorLength, corridorHeight]} />
        <meshStandardMaterial
          color="#1a1a1f"
          emissive="#25252a"
          emissiveIntensity={0.08}
          metalness={0.15}
          roughness={0.75}
        />
      </mesh>

      {/* Corridor Lighting - Ceiling Lights */}
      {Array.from({ length: sections.length }).map((_, i) => {
        const z = -i * 12 - 6
        return (
          <group key={i}>
            <pointLight
              position={[0, corridorHeight - 0.5, z]}
              intensity={0.8}
              color="#3b82f6"
              distance={8}
            />
            <mesh position={[0, corridorHeight - 0.3, z]}>
              <cylinderGeometry args={[0.3, 0.3, 0.1, 16]} />
              <meshStandardMaterial
                color="#3b82f6"
                emissive="#1e40af"
                emissiveIntensity={1}
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          </group>
        )
      })}

      {/* Section Doors - Left and Right sides alternating */}
      {sections.map((section, index) => {
        const isLeft = index % 2 === 0
        const z = -index * 12 - 6
        const x = isLeft ? -corridorWidth / 2 + 0.1 : corridorWidth / 2 - 0.1

        return (
          <SectionDoor
            key={section.id}
            section={section}
            position={[x, 1.5, z]}
            rotation={[0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0]}
            isLeft={isLeft}
            onClick={() => onDoorClick(section.id)}
          />
        )
      })}
    </group>
  )
}

