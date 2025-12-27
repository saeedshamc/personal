'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Skill } from '@/data/skills'
import Corridor from './building/Corridor'
import SkillRoom from './building/SkillRoom'
import ExitDoor from './building/ExitDoor'
import { ViewMode } from './Skills3DExperience'

interface Building3DProps {
  skills: Skill[]
  currentRoomIndex: number | null
  viewMode: ViewMode
  onEnterRoom: (index: number) => void
  onExitRoom: () => void
  onExitSkillsRoom?: () => void
}

export default function Building3D({
  skills,
  currentRoomIndex,
  viewMode,
  onEnterRoom,
  onExitRoom,
  onExitSkillsRoom,
}: Building3DProps) {
  const buildingRef = useRef<THREE.Group>(null)

  useFrame(() => {
    // Building can have subtle animations if needed
  })

  // Split skills into left and right rooms
  const leftRooms = skills.filter((_, i) => i % 2 === 0)
  const rightRooms = skills.filter((_, i) => i % 2 === 1)

  // Calculate corridor start position (beginning of corridor)
  const corridorLength = skills.length * 3
  const startZ = -corridorLength / 2

  return (
    <group ref={buildingRef}>
      {/* Exit Door at the beginning of corridor */}
      {onExitSkillsRoom && viewMode === 'corridor' && (
        <ExitDoor
          position={[0, 1.5, startZ]}
          onExit={onExitSkillsRoom}
        />
      )}

      {/* Main Corridor */}
      <Corridor 
        length={skills.length * 3} 
        onEnterRoom={onEnterRoom}
        skills={skills}
      />

      {/* Left Side Rooms */}
      {leftRooms.map((skill, index) => {
        const originalIndex = skills.indexOf(skill)
        const position: [number, number, number] = [
          -8,
          0,
          originalIndex * 3 - (skills.length * 3) / 2 + 1.5
        ]
        
        return (
          <SkillRoom
            key={skill.name}
            skill={skill}
            position={position}
            roomIndex={originalIndex}
            isActive={currentRoomIndex === originalIndex}
            viewMode={viewMode}
            onEnter={() => onEnterRoom(originalIndex)}
            onExit={onExitRoom}
          />
        )
      })}

      {/* Right Side Rooms */}
      {rightRooms.map((skill, index) => {
        const originalIndex = skills.indexOf(skill)
        const position: [number, number, number] = [
          8,
          0,
          originalIndex * 3 - (skills.length * 3) / 2 + 1.5
        ]
        
        return (
          <SkillRoom
            key={skill.name}
            skill={skill}
            position={position}
            roomIndex={originalIndex}
            isActive={currentRoomIndex === originalIndex}
            viewMode={viewMode}
            onEnter={() => onEnterRoom(originalIndex)}
            onExit={onExitRoom}
          />
        )
      })}
    </group>
  )
}

