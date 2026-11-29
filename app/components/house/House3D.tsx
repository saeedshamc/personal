'use client'

import { useRef } from 'react'
import * as THREE from 'three'
import Floor from './Floor'
import Staircase from './Staircase'
import StaircaseTower from './StaircaseTower'
import CityEnvironment from '../three/city/CityEnvironment'
import { ViewMode } from '../main/Main3DExperience'
import { FLOOR_WIDTH, FLOOR_HEIGHT as FLOOR_H } from './Floor'
import { Project } from '@/data/projects'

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
  onSelectProject?: (project: Project) => void
  onInteractWorkstation?: () => void
  onLookTelescope?: () => void
  onBrewCoffee?: () => void
}

const FLOOR_HEIGHT = 5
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
  onSelectProject,
  onInteractWorkstation,
  onLookTelescope,
  onBrewCoffee,
}: House3DProps) {
  const houseRef = useRef<THREE.Group>(null)
  const totalFloors = sections.length + 1 // +1 for lobby

  return (
    <group ref={houseRef}>
      {/* ============ CITY SKYLINE EXTERIOR ENVIRONMENT ============ */}
      <CityEnvironment />

      {/* ============ GROUND FLOOR - ENTRANCE LOBBY ============ */}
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
        onBrewCoffee={onBrewCoffee}
        onSelectProject={onSelectProject}
        onInteractWorkstation={onInteractWorkstation}
        onLookTelescope={onLookTelescope}
      />

      {/* ============ PORTFOLIO FLOORS (1 TO 5) ============ */}
      {sections.map((section, index) => {
        const floorNumber = index + 1
        const yPosition = floorNumber * FLOOR_HEIGHT

        return (
          <group key={section.id}>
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
              onSelectProject={onSelectProject}
              onInteractWorkstation={onInteractWorkstation}
              onLookTelescope={onLookTelescope}
              onBrewCoffee={onBrewCoffee}
            />
          </group>
        )
      })}

      {/* ============ ENCLOSED MODERN STAIRCASE TOWER ============ */}
      <group position={[STAIRCASE_X, 0, 0]}>
        {/* Exterior Walls and Windows around Staircase */}
        <StaircaseTower
          totalFloors={totalFloors}
          floorHeight={FLOOR_HEIGHT}
          currentFloor={currentFloor}
        />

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

      {/* ============ CONNECTION WALKWAYS WITH GLASS RAILINGS ============ */}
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
  const walkwayColor = '#1e293b'

  return (
    <group position={position}>
      {/* Walkway floor */}
      <mesh position={[walkwayLength / 2, 0.02, 0]} receiveShadow>
        <boxGeometry args={[walkwayLength, 0.15, walkwayWidth]} />
        <meshStandardMaterial
          color={walkwayColor}
          metalness={0.4}
          roughness={0.6}
        />
      </mesh>

      {/* Walkway ceiling */}
      <mesh position={[walkwayLength / 2, FLOOR_H, 0]}>
        <boxGeometry args={[walkwayLength, 0.1, walkwayWidth]} />
        <meshStandardMaterial
          color={walkwayColor}
          metalness={0.4}
          roughness={0.6}
        />
      </mesh>

      {/* Modern Tempered Glass Railings with Stainless Steel Top Rail */}
      {[-walkwayWidth / 2, walkwayWidth / 2].map((rz, i) => (
        <group key={`w給-${i}`} position={[walkwayLength / 2, 0.55, rz]}>
          {/* Glass */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[walkwayLength, 0.85, 0.02]} />
            <meshPhysicalMaterial
              color="#bae6fd"
              transparent
              opacity={0.35}
              roughness={0.08}
              metalness={0.1}
            />
          </mesh>
          {/* Handrail */}
          <mesh position={[0, 0.45, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.025, 0.025, walkwayLength, 8]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.1} />
          </mesh>
        </group>
      ))}

      {/* Walkway Lighting */}
      {isCurrentFloor && (
        <pointLight
          position={[walkwayLength / 2, FLOOR_H - 0.4, 0]}
          intensity={0.6}
          color="#38bdf8"
          distance={6}
          decay={2}
        />
      )}
    </group>
  )
}

export { FLOOR_HEIGHT }
