'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import Floor from './Floor'
import Staircase from './Staircase'
import { ViewMode } from '../main/Main3DExperience'
import { FLOOR_WIDTH, FLOOR_DEPTH, FLOOR_HEIGHT as FLOOR_H } from './Floor'

interface Section {
  id: string
  name: string
  category: string
}

interface House3DProps {
  sections: Section[]
  currentFloor: number
  currentRoomIndex: number | null
  viewMode: ViewMode
  onEnterRoom: (index: number) => void
  onExitRoom: () => void
  onChangeFloor: (floor: number) => void
  currentSkillRoomIndex?: number | null
  skillViewMode?: ViewMode
  onEnterSkillRoom?: (index: number) => void
  onExitSkillRoom?: () => void
}

const FLOOR_HEIGHT = 5

// Position staircase outside the building (to the right side)
const STAIRCASE_X = FLOOR_WIDTH / 2 + 2

export default function House3D({
  sections,
  currentFloor,
  currentRoomIndex,
  viewMode,
  onEnterRoom,
  onExitRoom,
  onChangeFloor,
  currentSkillRoomIndex,
  skillViewMode,
  onEnterSkillRoom,
  onExitSkillRoom,
}: House3DProps) {
  const houseRef = useRef<THREE.Group>(null)

  useFrame(() => {
    // House animations if needed
  })

  const totalFloors = sections.length + 1 // +1 for lobby

  return (
    <group ref={houseRef}>
      {/* Ground Floor - Entrance/Lobby */}
      <Floor
        floorNumber={0}
        section={null}
        position={[0, 0, 0]}
        isCurrentFloor={currentFloor === 0}
        isActive={false}
        viewMode={viewMode}
        onEnter={() => {}}
        onExit={onExitRoom}
        isLobby={true}
      />

      {/* Section Floors */}
      {sections.map((section, index) => {
        const floorNumber = index + 1
        const yPosition = floorNumber * FLOOR_HEIGHT

        return (
          <group key={section.id}>
            {/* Floor */}
            <Floor
              floorNumber={floorNumber}
              section={section}
              position={[0, yPosition, 0]}
              isCurrentFloor={currentFloor === floorNumber}
              isActive={currentRoomIndex === index}
              viewMode={viewMode}
              onEnter={() => onEnterRoom(index)}
              onExit={onExitRoom}
              currentSkillRoomIndex={section.id === 'skills' ? currentSkillRoomIndex : undefined}
              skillViewMode={section.id === 'skills' ? skillViewMode : undefined}
              onEnterSkillRoom={section.id === 'skills' ? onEnterSkillRoom : undefined}
              onExitSkillRoom={section.id === 'skills' ? onExitSkillRoom : undefined}
            />
          </group>
        )
      })}

      {/* ============ EXTERNAL STAIRCASE TOWER ============ */}
      <group position={[STAIRCASE_X, 0, 0]}>
        {/* Staircases for all floors */}
        {Array.from({ length: totalFloors - 1 }).map((_, index) => {
          const fromFloor = index
          const toFloor = index + 1
          const yPosition = fromFloor * FLOOR_HEIGHT

          return (
            <Staircase
              key={`stair-${fromFloor}-${toFloor}`}
              position={[0, yPosition, 0]}
              fromFloor={fromFloor}
              toFloor={toFloor}
              currentFloor={currentFloor}
              onClimb={() => onChangeFloor(toFloor)}
              onDescend={() => onChangeFloor(fromFloor)}
            />
          )
        })}

      </group>

      {/* Connection walkways between building and staircase */}
      {Array.from({ length: totalFloors }).map((_, floorIndex) => {
        const yPosition = floorIndex * FLOOR_HEIGHT
        return (
          <ConnectionWalkway 
            key={`walkway-${floorIndex}`}
            position={[FLOOR_WIDTH / 2, yPosition, 0]}
            floorIndex={floorIndex}
            isCurrentFloor={currentFloor === floorIndex}
          />
        )
      })}
    </group>
  )
}

// Connection walkway between main building and staircase tower
interface ConnectionWalkwayProps {
  position: [number, number, number]
  floorIndex: number
  isCurrentFloor: boolean
}

function ConnectionWalkway({ position, floorIndex, isCurrentFloor }: ConnectionWalkwayProps) {
  const walkwayLength = 4
  const walkwayWidth = 2.5
  const walkwayColor = '#e8e6e3'

  return (
    <group position={position}>
      {/* Walkway floor */}
      <mesh position={[walkwayLength / 2, 0.02, 0]} receiveShadow>
        <boxGeometry args={[walkwayLength, 0.15, walkwayWidth]} />
        <meshStandardMaterial
          color={walkwayColor}
          emissive={walkwayColor}
          emissiveIntensity={isCurrentFloor ? 0.08 : 0.03}
          metalness={0.2}
          roughness={0.85}
        />
      </mesh>

      {/* Walkway ceiling */}
      <mesh position={[walkwayLength / 2, FLOOR_H, 0]}>
        <boxGeometry args={[walkwayLength, 0.1, walkwayWidth]} />
        <meshStandardMaterial
          color={walkwayColor}
          metalness={0.2}
          roughness={0.85}
        />
      </mesh>

      {/* Railings */}
      <mesh position={[walkwayLength / 2, 1, walkwayWidth / 2]}>
        <boxGeometry args={[walkwayLength, 0.05, 0.05]} />
        <meshStandardMaterial
          color="#c4beb5"
          metalness={0.5}
          roughness={0.5}
        />
      </mesh>

      <mesh position={[walkwayLength / 2, 1, -walkwayWidth / 2]}>
        <boxGeometry args={[walkwayLength, 0.05, 0.05]} />
        <meshStandardMaterial
          color="#c4beb5"
          metalness={0.5}
          roughness={0.5}
        />
      </mesh>

      {/* Light */}
      {isCurrentFloor && (
        <pointLight
          position={[walkwayLength / 2, FLOOR_H - 0.5, 0]}
          intensity={0.5}
          color="#fff8f0"
          distance={6}
        />
      )}
    </group>
  )
}

export { FLOOR_HEIGHT }
