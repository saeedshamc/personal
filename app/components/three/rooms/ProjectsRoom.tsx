'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, Html } from '@react-three/drei'
import * as THREE from 'three'
import { projects } from '@/data/projects'

interface ProjectsRoomProps {
  position: [number, number, number]
}

export default function ProjectsRoom({ position }: ProjectsRoomProps) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.07) * 0.1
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
        Featured Projects
      </Text>

      {/* Project cards in 3D orbit */}
      {projects.map((project, i) => {
        const angle = (i / projects.length) * Math.PI * 2
        const radius = 4
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const y = (i % 2 - 0.5) * 2

        return (
          <Float key={i} speed={1.2} rotationIntensity={0.5} floatIntensity={0.4}>
            <group position={[x, y, z]}>
              <mesh>
                <boxGeometry args={[2.5, 2, 0.2]} />
                <meshStandardMaterial
                  color="#1e293b"
                  emissive="#10b981"
                  emissiveIntensity={0.3}
                  metalness={0.7}
                  roughness={0.3}
                />
              </mesh>
              <Text
                position={[0, 0.6, 0.15]}
                fontSize={0.18}
                color="#10b981"
                anchorX="center"
                anchorY="middle"
                maxWidth={2.2}
              >
                {project.title}
              </Text>
              <Text
                position={[0, 0, 0.15]}
                fontSize={0.1}
                color="#94a3b8"
                anchorX="center"
                anchorY="middle"
                maxWidth={2.2}
              >
                {project.description.substring(0, 50)}...
              </Text>
            </group>
          </Float>
        )
      })}

      {/* Connecting lines */}
      {projects.map((_, i) => {
        if (i === projects.length - 1) return null
        const angle1 = (i / projects.length) * Math.PI * 2
        const angle2 = ((i + 1) / projects.length) * Math.PI * 2
        const radius = 4
        const x1 = Math.cos(angle1) * radius
        const z1 = Math.sin(angle1) * radius
        const x2 = Math.cos(angle2) * radius
        const z2 = Math.sin(angle2) * radius

        return (
          <line key={i}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={new Float32Array([x1, 0, z1, x2, 0, z2])}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#10b981" opacity={0.2} transparent />
          </line>
        )
      })}
    </group>
  )
}

