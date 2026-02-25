'use client'

import { useRef, useState } from 'react'
import { Text, Float } from '@react-three/drei'
import * as THREE from 'three'
import { Skill } from '@/data/skills'

interface SkillDoorsAroundWallsProps {
  skills: Skill[]
  floorWidth: number
  floorDepth: number
  floorHeight: number
  onEnterSkillRoom: (index: number) => void
  staircaseAreaWidth?: number
}

const categoryColors: Record<string, string> = {
  frontend: '#3b82f6',
  backend: '#22c55e',
  mobile: '#f97316',
  tools: '#8b5cf6',
  security: '#ef4444',
  database: '#06b6d4',
}

const DOOR_WIDTH = 1.2
const DOOR_HEIGHT = 2.4
const DOOR_SPACING = 3.5

export default function SkillDoorsAroundWalls({
  skills,
  floorWidth,
  floorDepth,
  floorHeight,
  onEnterSkillRoom,
  staircaseAreaWidth = 8,
}: SkillDoorsAroundWallsProps) {
  const groupRef = useRef<THREE.Group>(null)

  // Calculate available width on right wall (excluding staircase area)
  const rightWallAvailableStart = -floorDepth / 2 + 3
  const rightWallAvailableEnd = floorDepth / 2 - 3
  const staircaseZStart = -5
  const staircaseZEnd = 5

  const wallPositions: Array<{
    wall: 'front' | 'back' | 'left'
    maxDoors: number
    getPosition: (index: number) => [number, number, number]
    rotation: number
  }> = [
    // Front wall - full width
    {
      wall: 'front',
      maxDoors: Math.floor((floorWidth - 4) / DOOR_SPACING),
      getPosition: (i) => [
        -floorWidth / 2 + 2 + i * DOOR_SPACING,
        DOOR_HEIGHT / 2,
        -floorDepth / 2 + 0.1
      ],
      rotation: 0,
    },
    // Back wall - full width
    {
      wall: 'back',
      maxDoors: Math.floor((floorWidth - 4) / DOOR_SPACING),
      getPosition: (i) => [
        floorWidth / 2 - 2 - i * DOOR_SPACING,
        DOOR_HEIGHT / 2,
        floorDepth / 2 - 0.1
      ],
      rotation: Math.PI,
    },
    // Left wall - full depth
    {
      wall: 'left',
      maxDoors: Math.floor((floorDepth - 4) / DOOR_SPACING),
      getPosition: (i) => [
        -floorWidth / 2 + 0.1,
        DOOR_HEIGHT / 2,
        floorDepth / 2 - 2 - i * DOOR_SPACING
      ],
      rotation: Math.PI / 2,
    },
  ]

  let skillIndex = 0
  const doors: JSX.Element[] = []

  for (const wallConfig of wallPositions) {
    for (let i = 0; i < wallConfig.maxDoors && skillIndex < skills.length; i++) {
      const skill = skills[skillIndex]
      const position = wallConfig.getPosition(i)
      const color = categoryColors[skill.category] || '#64748b'
      const currentIndex = skillIndex

      doors.push(
        <SkillDoor
          key={`${skill.name}-${skillIndex}`}
          skill={skill}
          position={position}
          rotation={wallConfig.rotation}
          color={color}
          index={currentIndex}
          onEnter={() => onEnterSkillRoom(currentIndex)}
        />
      )

      skillIndex++
    }
  }

  return <group ref={groupRef}>{doors}</group>
}

interface SkillDoorProps {
  skill: Skill
  position: [number, number, number]
  rotation: number
  color: string
  index: number
  onEnter: () => void
}

function SkillDoor({ skill, position, rotation, color, index, onEnter }: SkillDoorProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Door Frame */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[DOOR_WIDTH + 0.2, DOOR_HEIGHT + 0.15, 0.15]} />
        <meshStandardMaterial
          color="#1a1a1f"
          metalness={0.5}
          roughness={0.5}
        />
      </mesh>

      {/* Door */}
      <mesh
        position={[0, 0, 0.05]}
        onClick={onEnter}
        onPointerOver={() => {
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = 'default'
        }}
      >
        <boxGeometry args={[DOOR_WIDTH, DOOR_HEIGHT, 0.08]} />
        <meshStandardMaterial
          color={hovered ? color : '#2a2a35'}
          emissive={color}
          emissiveIntensity={hovered ? 0.5 : 0.15}
          metalness={0.4}
          roughness={0.6}
        />
      </mesh>

      {/* Door Handle */}
      <mesh position={[DOOR_WIDTH / 2 - 0.15, 0, 0.12]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial
          color="#64748b"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Skill Name on Door */}
      <Text
        position={[0, 0.3, 0.12]}
        fontSize={0.15}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={DOOR_WIDTH - 0.2}
      >
        {skill.name}
      </Text>

      {/* Category Badge */}
      <mesh position={[0, -0.5, 0.12]}>
        <boxGeometry args={[0.8, 0.25, 0.02]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>
      <Text
        position={[0, -0.5, 0.14]}
        fontSize={0.1}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {skill.category}
      </Text>

      {/* Door Light */}
      <pointLight
        position={[0, 0.5, 0.5]}
        intensity={hovered ? 0.5 : 0.2}
        color={color}
        distance={3}
      />

      {/* Sign Above Door */}
      <Float speed={1} rotationIntensity={0.1} floatIntensity={0.15}>
        <group position={[0, DOOR_HEIGHT / 2 + 0.4, 0.2]}>
          <mesh>
            <boxGeometry args={[1.4, 0.4, 0.08]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.4}
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
          <Text
            position={[0, 0, 0.05]}
            fontSize={0.14}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            {`#${index + 1}`}
          </Text>
        </group>
      </Float>
    </group>
  )
}
