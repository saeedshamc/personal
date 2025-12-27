'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, Html } from '@react-three/drei'
import * as THREE from 'three'
import { Skill } from '@/data/skills'

interface RoomInteriorProps {
  skill: Skill
  details: {
    description: string
    level: string
    projects: string
    experience: string
    technologies: string[]
    achievements: string[]
  }
  color: string
  position: [number, number, number]
  onExit: () => void
}

export default function RoomInterior({
  skill,
  details,
  color,
  position,
  onExit,
}: RoomInteriorProps) {
  const roomRef = useRef<THREE.Group>(null)

  useFrame(() => {
    if (roomRef.current) {
      roomRef.current.rotation.y = Math.sin(Date.now() * 0.0005) * 0.02
    }
  })

  const roomSize = 8

  return (
    <group ref={roomRef} position={position}>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[roomSize, roomSize]} />
        <meshStandardMaterial
          color="#1e293b"
          emissive={color}
          emissiveIntensity={0.1}
          metalness={0.3}
          roughness={0.8}
        />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4, 0]} receiveShadow>
        <planeGeometry args={[roomSize, roomSize]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive={color}
          emissiveIntensity={0.05}
          metalness={0.2}
          roughness={0.9}
        />
      </mesh>

      {/* Walls */}
      {/* Back Wall */}
      <mesh position={[0, 2, -roomSize / 2]} receiveShadow>
        <planeGeometry args={[roomSize, 4]} />
        <meshStandardMaterial
          color="#1e293b"
          emissive={color}
          emissiveIntensity={0.15}
          metalness={0.5}
          roughness={0.6}
        />
      </mesh>

      {/* Left Wall */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-roomSize / 2, 2, 0]} receiveShadow>
        <planeGeometry args={[roomSize, 4]} />
        <meshStandardMaterial
          color="#1e293b"
          emissive={color}
          emissiveIntensity={0.12}
          metalness={0.5}
          roughness={0.6}
        />
      </mesh>

      {/* Right Wall */}
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[roomSize / 2, 2, 0]} receiveShadow>
        <planeGeometry args={[roomSize, 4]} />
        <meshStandardMaterial
          color="#1e293b"
          emissive={color}
          emissiveIntensity={0.12}
          metalness={0.5}
          roughness={0.6}
        />
      </mesh>

      {/* Front Wall (with exit door) */}
      <mesh position={[0, 2, roomSize / 2]} receiveShadow>
        <planeGeometry args={[roomSize, 4]} />
        <meshStandardMaterial
          color="#1e293b"
          emissive={color}
          emissiveIntensity={0.12}
          metalness={0.5}
          roughness={0.6}
        />
      </mesh>

      {/* Exit Door */}
      <mesh
        position={[0, 1.5, roomSize / 2 - 0.1]}
        onClick={onExit}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default'
        }}
      >
        <boxGeometry args={[2, 3, 0.2]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive="#ef4444"
          emissiveIntensity={0.3}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
      <Text
        position={[0, 1.5, roomSize / 2 + 0.1]}
        fontSize={0.2}
        color="#ef4444"
        anchorX="center"
        anchorY="middle"
      >
        EXIT
      </Text>

      {/* Room Title - Center */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.2}>
        <Text
          position={[0, 3, -2]}
          fontSize={0.8}
          color={color}
          anchorX="center"
          anchorY="middle"
        >
          {skill.name}
        </Text>
      </Float>

      {/* Information Panels */}
      {/* Description - Back Wall */}
      <Html
        position={[-2.5, 2, -roomSize / 2 + 0.1]}
        center
        transform
        occlude
        style={{ pointerEvents: 'none' }}
      >
        <div className="bg-dark-800/95 backdrop-blur-md border border-primary-500/50 rounded-lg p-4 w-64 shadow-2xl">
          <h3 className="text-lg font-bold text-primary-400 mb-2">Description</h3>
          <p className="text-gray-300 text-sm leading-relaxed">{details.description}</p>
        </div>
      </Html>

      {/* Stats - Right Wall */}
      <Html
        position={[roomSize / 2 - 0.1, 2, 0]}
        center
        transform
        occlude
        style={{ pointerEvents: 'none' }}
      >
        <div className="bg-dark-800/95 backdrop-blur-md border border-primary-500/50 rounded-lg p-4 w-56 shadow-2xl">
          <h3 className="text-lg font-bold text-primary-400 mb-3">Statistics</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Level:</span>
              <span className="text-primary-300 font-semibold">{details.level}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Projects:</span>
              <span className="text-primary-300 font-semibold">{details.projects}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Experience:</span>
              <span className="text-primary-300 font-semibold">{details.experience}</span>
            </div>
          </div>
        </div>
      </Html>

      {/* Technologies - Left Wall */}
      {details.technologies.length > 0 && (
        <Html
          position={[-roomSize / 2 + 0.1, 2, 0]}
          center
          transform
          occlude
          style={{ pointerEvents: 'none' }}
        >
          <div className="bg-dark-800/95 backdrop-blur-md border border-primary-500/50 rounded-lg p-4 w-56 shadow-2xl">
            <h3 className="text-lg font-bold text-primary-400 mb-2">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {details.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="px-2 py-1 bg-primary-500/20 text-primary-300 rounded text-xs border border-primary-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Html>
      )}

      {/* Achievements - Back Wall Right */}
      {details.achievements.length > 0 && (
        <Html
          position={[2.5, 2, -roomSize / 2 + 0.1]}
          center
          transform
          occlude
          style={{ pointerEvents: 'none' }}
        >
          <div className="bg-dark-800/95 backdrop-blur-md border border-primary-500/50 rounded-lg p-4 w-64 shadow-2xl">
            <h3 className="text-lg font-bold text-primary-400 mb-2">Achievements</h3>
            <ul className="space-y-1 text-sm text-gray-300">
              {details.achievements.map((achievement, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-primary-400">✓</span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        </Html>
      )}

      {/* Floating Particles */}
      {Array.from({ length: 30 }).map((_, i) => {
        const angle = (i / 30) * Math.PI * 2
        const radius = 2
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const y = 1 + Math.random() * 2

        return (
          <Float key={i} speed={1 + Math.random()} rotationIntensity={1} floatIntensity={0.5}>
            <mesh position={[x, y, z]}>
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={0.8}
                transparent
                opacity={0.6}
              />
            </mesh>
          </Float>
        )
      })}

      {/* Room Lighting */}
      <pointLight
        position={[0, 3.5, 0]}
        intensity={1}
        color={color}
        distance={10}
      />
    </group>
  )
}

