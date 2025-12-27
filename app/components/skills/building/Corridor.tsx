'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { Skill } from '@/data/skills'

interface CorridorProps {
  length: number
  onEnterRoom: (index: number) => void
  skills: Skill[]
}

export default function Corridor({ length, onEnterRoom, skills }: CorridorProps) {
  const corridorRef = useRef<THREE.Group>(null)

  useFrame(() => {
    // Corridor animations if needed
  })

  const corridorWidth = 6
  const corridorHeight = 6 // Increased from 4 to 6 for better sign placement
  const startZ = -length / 2

  return (
    <group ref={corridorRef}>
      {/* Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[corridorWidth, length]} />
        <meshStandardMaterial
          color="#15151a"
          emissive="#1a1a1f"
          emissiveIntensity={0.06}
          metalness={0.2}
          roughness={0.85}
        />
      </mesh>

      {/* Ceiling */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, corridorHeight, 0]}
        receiveShadow
      >
        <planeGeometry args={[corridorWidth, length]} />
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
        position={[-corridorWidth / 2, corridorHeight / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[length, corridorHeight]} />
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
        position={[corridorWidth / 2, corridorHeight / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[length, corridorHeight]} />
        <meshStandardMaterial
          color="#1a1a1f"
          emissive="#25252a"
          emissiveIntensity={0.08}
          metalness={0.15}
          roughness={0.75}
        />
      </mesh>

      {/* Corridor Lighting - Ceiling Lights */}
      {Array.from({ length: Math.floor(length / 3) }).map((_, i) => {
        const z = startZ + i * 3 + 1.5
        return (
          <group key={i}>
            <pointLight
              position={[0, corridorHeight - 0.5, z]}
              intensity={0.8}
              color="#3b82f6"
              distance={5}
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

      {/* Skill Name on Floor - Only floor labels remain */}
      {skills.map((skill, index) => {
        const z = startZ + index * 3 + 1.5
        const isLeft = index % 2 === 0
        
        return (
          <group key={index}>
            {/* Skill Name on Floor */}
            <Text
              position={[isLeft ? -corridorWidth / 2 - 0.5 : corridorWidth / 2 + 0.5, 0.1, z]}
              rotation={[-Math.PI / 2, 0, 0]}
              fontSize={0.25}
              color="#64748b"
              anchorX="center"
              anchorY="middle"
            >
              {skill.name}
            </Text>
          </group>
        )
      })}

      {/* Direction Arrows - Adjusted for new height */}
      <Text
        position={[0, 3, startZ - 2]}
        fontSize={0.5}
        color="#3b82f6"
        anchorX="center"
        anchorY="middle"
      >
        START
      </Text>
      <Text
        position={[0, 3, -startZ + 2]}
        fontSize={0.5}
        color="#3b82f6"
        anchorX="center"
        anchorY="middle"
      >
        END
      </Text>
    </group>
  )
}

