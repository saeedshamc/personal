'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float } from '@react-three/drei'
import * as THREE from 'three'
import { ViewMode } from '../Main3DExperience'
import SectionDoor from './SectionDoor'
import SectionInterior from './SectionInterior'

interface Section {
  id: string
  name: string
  category: string
}

interface SectionRoomProps {
  section: Section
  position: [number, number, number]
  roomIndex: number
  isActive: boolean
  viewMode: ViewMode
  onEnter: () => void
  onExit: () => void
  currentSkillRoomIndex?: number | null
  skillViewMode?: ViewMode
  onEnterSkillRoom?: (index: number) => void
  onExitSkillRoom?: () => void
}

const categoryColors: Record<string, string> = {
  main: '#3b82f6',
}

export default function SectionRoom({
  section,
  position,
  roomIndex,
  isActive,
  viewMode,
  onEnter,
  onExit,
  currentSkillRoomIndex,
  skillViewMode,
  onEnterSkillRoom,
  onExitSkillRoom,
}: SectionRoomProps) {
  const roomRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const color = categoryColors[section.category] || '#64748b'
  const isLeft = position[0] < 0

  useFrame(() => {
    if (roomRef.current && hovered) {
      // Subtle animations
    }
  })

  // Calculate door position on corridor wall
  const corridorWallX = isLeft ? -3 : 3
  const doorZ = position[2]

  return (
    <group ref={roomRef}>
      {/* Room Exterior - Only show when not inside */}
      {viewMode === 'corridor' && (
        <>
          {/* Room Door - On Corridor Wall */}
          <SectionDoor
            position={[corridorWallX, 1.5, doorZ]}
            rotation={[0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0]}
            color={color}
            sectionName={section.name}
            roomNumber={roomIndex + 1}
            onEnter={onEnter}
            isHovered={false}
            onHover={() => {}}
            isLeft={isLeft}
          />

          {/* Room Sign Board - Inside corridor, positioned above door */}
          <Float speed={1} rotationIntensity={0.2} floatIntensity={0.2}>
            <group position={[corridorWallX + (isLeft ? 0.05 : -0.05), 4.2, doorZ]}>
              {/* Sign Board - Facing both sides */}
              <mesh rotation={[0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0]}>
                <boxGeometry args={[1.8, 0.7, 0.12]} />
                <meshStandardMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={0.5}
                  metalness={0.7}
                  roughness={0.3}
                />
              </mesh>
              
              {/* Sign Text - Front side */}
              <Text
                position={[isLeft ? 0.1 : -0.1, 0.1, 0.07]}
                rotation={[0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0]}
                fontSize={0.28}
                color="#ffffff"
                anchorX="center"
                anchorY="middle"
                maxWidth={1.5}
              >
                {section.name}
              </Text>

              {/* Sign Text - Back side */}
              <Text
                position={[isLeft ? -0.1 : 0.1, 0.1, -0.07]}
                rotation={[0, isLeft ? -Math.PI / 2 : Math.PI / 2, 0]}
                fontSize={0.28}
                color="#ffffff"
                anchorX="center"
                anchorY="middle"
                maxWidth={1.5}
              >
                {section.name}
              </Text>
            </group>
          </Float>
        </>
      )}

      {/* Room Interior - Only render when inside */}
      {isActive && viewMode === 'room' && (
        <SectionInterior
          section={section}
          color={color}
          position={position}
          onExit={onExit}
          onEnterSkillRoom={section.id === 'skills' ? onEnterSkillRoom : undefined}
          onExitSkillRoom={section.id === 'skills' ? onExitSkillRoom : undefined}
          currentSkillRoomIndex={section.id === 'skills' ? currentSkillRoomIndex : undefined}
          skillViewMode={section.id === 'skills' ? skillViewMode : undefined}
        />
      )}
    </group>
  )
}

