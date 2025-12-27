'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import MainCorridor from './building/MainCorridor'
import SectionRoom from './building/SectionRoom'
import { ViewMode } from './Main3DExperience'

interface Section {
  id: string
  name: string
  category: string
}

interface MainBuilding3DProps {
  sections: Section[]
  currentRoomIndex: number | null
  viewMode: ViewMode
  onEnterRoom: (index: number) => void
  onExitRoom: () => void
  currentSkillRoomIndex?: number | null
  skillViewMode?: ViewMode
  onEnterSkillRoom?: (index: number) => void
  onExitSkillRoom?: () => void
}

export default function MainBuilding3D({
  sections,
  currentRoomIndex,
  viewMode,
  onEnterRoom,
  onExitRoom,
  currentSkillRoomIndex,
  skillViewMode,
  onEnterSkillRoom,
  onExitSkillRoom,
}: MainBuilding3DProps) {
  const buildingRef = useRef<THREE.Group>(null)

  useFrame(() => {
    // Building can have subtle animations if needed
  })

  // Split sections into left and right rooms
  const leftRooms = sections.filter((_, i) => i % 2 === 0)
  const rightRooms = sections.filter((_, i) => i % 2 === 1)

  return (
    <group ref={buildingRef}>
      {/* Main Corridor */}
      <MainCorridor 
        length={sections.length * 3} 
        sections={sections}
      />

      {/* Left Side Rooms */}
      {leftRooms.map((section, index) => {
        const originalIndex = sections.indexOf(section)
        const position: [number, number, number] = [
          -8, // X position for left rooms
          0,
          originalIndex * 3 - (sections.length * 3) / 2 + 1.5 // Z position along corridor
        ]
        
        return (
          <SectionRoom
            key={section.id}
            section={section}
            position={position}
            roomIndex={originalIndex}
            isActive={currentRoomIndex === originalIndex}
            viewMode={viewMode}
            onEnter={() => onEnterRoom(originalIndex)}
            onExit={onExitRoom}
            currentSkillRoomIndex={currentSkillRoomIndex}
            skillViewMode={skillViewMode}
            onEnterSkillRoom={onEnterSkillRoom}
            onExitSkillRoom={onExitSkillRoom}
          />
        )
      })}

      {/* Right Side Rooms */}
      {rightRooms.map((section, index) => {
        const originalIndex = sections.indexOf(section)
        const position: [number, number, number] = [
          8, // X position for right rooms
          0,
          originalIndex * 3 - (sections.length * 3) / 2 + 1.5 // Z position along corridor
        ]
        
        return (
          <SectionRoom
            key={section.id}
            section={section}
            position={position}
            roomIndex={originalIndex}
            isActive={currentRoomIndex === originalIndex}
            viewMode={viewMode}
            onEnter={() => onEnterRoom(originalIndex)}
            onExit={onExitRoom}
            currentSkillRoomIndex={currentSkillRoomIndex}
            skillViewMode={skillViewMode}
            onEnterSkillRoom={onEnterSkillRoom}
            onExitSkillRoom={onExitSkillRoom}
          />
        )
      })}
    </group>
  )
}

