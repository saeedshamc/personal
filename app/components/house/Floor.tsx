'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, Html } from '@react-three/drei'
import * as THREE from 'three'
import { ViewMode } from '../main/Main3DExperience'
import { skills, Skill } from '@/data/skills'
import SkillDoorsAroundWalls from './SkillDoorsAroundWalls'

interface Section {
  id: string
  name: string
  category: string
}

interface FloorProps {
  floorNumber: number
  section: Section | null
  position: [number, number, number]
  isCurrentFloor: boolean
  isActive: boolean
  viewMode: ViewMode
  onEnter: () => void
  onExit: () => void
  isLobby?: boolean
  currentSkillRoomIndex?: number | null
  skillViewMode?: ViewMode
  onEnterSkillRoom?: (index: number) => void
  onExitSkillRoom?: () => void
}

export const FLOOR_WIDTH = 28
export const FLOOR_DEPTH = 28
export const FLOOR_HEIGHT = 5
export const STAIRCASE_AREA_WIDTH = 8
export const STAIRCASE_AREA_DEPTH = 10

const categoryColors: Record<string, string> = {
  main: '#3b82f6',
  frontend: '#3b82f6',
  backend: '#22c55e',
  mobile: '#f97316',
  tools: '#8b5cf6',
  security: '#ef4444',
  database: '#06b6d4',
}

// رنگ هر طبقه — سفید و کرم (لابی و ۵ طبقه بعدی)
const FLOOR_PALETTE: Record<number, { floor: string; walls: string; ceiling: string }> = {
  0: { floor: '#fafaf9', walls: '#f5f5f4', ceiling: '#e7e5e4' },
  1: { floor: '#f5f5f4', walls: '#e7e5e4', ceiling: '#d6d3d1' },
  2: { floor: '#faf8f5', walls: '#f0ebe3', ceiling: '#e8e4dc' },
  3: { floor: '#f8f6f3', walls: '#ebe8e2', ceiling: '#ddd9d2' },
  4: { floor: '#f7f5f2', walls: '#eae7e2', ceiling: '#dcd8d1' },
  5: { floor: '#f4f2ef', walls: '#e5e2dc', ceiling: '#d6d3cd' },
}

export default function Floor({
  floorNumber,
  section,
  position,
  isCurrentFloor,
  isActive,
  viewMode,
  onEnter,
  onExit,
  isLobby = false,
  currentSkillRoomIndex,
  skillViewMode,
  onEnterSkillRoom,
  onExitSkillRoom,
}: FloorProps) {
  const floorRef = useRef<THREE.Group>(null)
  const color = section ? (categoryColors[section.category] || '#64748b') : '#3b82f6'
  const palette = FLOOR_PALETTE[floorNumber] ?? FLOOR_PALETTE[0]
  const floorColor = palette.floor
  const wallColor = palette.walls
  const ceilingColor = palette.ceiling

  useFrame(() => {})

  const isSkillsFloor = section?.id === 'skills'
  const isInSkillRoom = isSkillsFloor && currentSkillRoomIndex !== null && skillViewMode === 'room'
  const currentSkill = isInSkillRoom ? skills[currentSkillRoomIndex!] : null

  return (
    <group ref={floorRef} position={position}>
      {/* Floor Surface */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.01, 0]}
        receiveShadow
      >
        <planeGeometry args={[FLOOR_WIDTH, FLOOR_DEPTH]} />
        <meshStandardMaterial
          color={floorColor}
          emissive={floorColor}
          emissiveIntensity={isCurrentFloor ? 0.08 : 0.03}
          metalness={0.2}
          roughness={0.85}
        />
      </mesh>

      {/* Floor Grid Pattern */}
      {isCurrentFloor && (
        <group position={[0, 0.02, 0]}>
          {Array.from({ length: 15 }).map((_, i) => (
            <mesh key={`h-${i}`} position={[0, 0, -FLOOR_DEPTH / 2 + i * 2]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[FLOOR_WIDTH, 0.02]} />
              <meshStandardMaterial
                color={wallColor}
                emissive={wallColor}
                emissiveIntensity={0.15}
                transparent
                opacity={0.25}
              />
            </mesh>
          ))}
          {Array.from({ length: 15 }).map((_, i) => (
            <mesh key={`v-${i}`} position={[-FLOOR_WIDTH / 2 + i * 2, 0, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
              <planeGeometry args={[FLOOR_DEPTH, 0.02]} />
              <meshStandardMaterial
                color={wallColor}
                emissive={wallColor}
                emissiveIntensity={0.15}
                transparent
                opacity={0.25}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* Ceiling */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, FLOOR_HEIGHT, 0]}
        receiveShadow
      >
        <planeGeometry args={[FLOOR_WIDTH, FLOOR_DEPTH]} />
        <meshStandardMaterial
          color={ceilingColor}
          emissive={ceilingColor}
          emissiveIntensity={0.06}
          metalness={0.2}
          roughness={0.85}
        />
      </mesh>

      {/* ============ WALLS ============ */}
      
      {/* Front Wall (solid) */}
      <mesh position={[0, FLOOR_HEIGHT / 2, -FLOOR_DEPTH / 2]} receiveShadow>
        <planeGeometry args={[FLOOR_WIDTH, FLOOR_HEIGHT]} />
        <meshStandardMaterial
          color={wallColor}
          emissive={wallColor}
          emissiveIntensity={0.06}
          metalness={0.15}
          roughness={0.75}
        />
      </mesh>

      {/* Back Wall (solid) */}
      <mesh position={[0, FLOOR_HEIGHT / 2, FLOOR_DEPTH / 2]} rotation={[0, Math.PI, 0]} receiveShadow>
        <planeGeometry args={[FLOOR_WIDTH, FLOOR_HEIGHT]} />
        <meshStandardMaterial
          color={wallColor}
          emissive={wallColor}
          emissiveIntensity={0.06}
          metalness={0.15}
          roughness={0.75}
        />
      </mesh>

      {/* Left Wall (solid) */}
      <mesh position={[-FLOOR_WIDTH / 2, FLOOR_HEIGHT / 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[FLOOR_DEPTH, FLOOR_HEIGHT]} />
        <meshStandardMaterial
          color={wallColor}
          emissive={wallColor}
          emissiveIntensity={0.06}
          metalness={0.15}
          roughness={0.75}
        />
      </mesh>

      {/* Ceiling Lights */}
      {[[-6, -6], [0, -6], [6, -6], [-6, 0], [0, 0], [6, 0], [-6, 6], [0, 6]].map(([x, z], i) => (
        <group key={i}>
          <pointLight
            position={[x, FLOOR_HEIGHT - 0.5, z]}
            intensity={isCurrentFloor ? 0.6 : 0.2}
            color="#fff8f0"
            distance={12}
          />
          <mesh position={[x, FLOOR_HEIGHT - 0.15, z]}>
            <cylinderGeometry args={[0.3, 0.3, 0.08, 16]} />
            <meshStandardMaterial
              color={ceilingColor}
              emissive={ceilingColor}
              emissiveIntensity={isCurrentFloor ? 0.4 : 0.15}
              metalness={0.5}
              roughness={0.5}
            />
          </mesh>
        </group>
      ))}

      {/* ============ SKILLS FLOOR - Doors around walls ============ */}
      {isCurrentFloor && isSkillsFloor && onEnterSkillRoom && !isInSkillRoom && (
        <SkillDoorsAroundWalls
          skills={skills}
          floorWidth={FLOOR_WIDTH}
          floorDepth={FLOOR_DEPTH}
          floorHeight={FLOOR_HEIGHT}
          onEnterSkillRoom={onEnterSkillRoom}
          staircaseAreaWidth={STAIRCASE_AREA_WIDTH}
        />
      )}

      {/* Skill Room Interior */}
      {isCurrentFloor && isSkillsFloor && isInSkillRoom && currentSkill && onExitSkillRoom && (
        <SkillRoomInterior
          skill={currentSkill}
          skillIndex={currentSkillRoomIndex!}
          onExit={onExitSkillRoom}
        />
      )}

      {/* Skill Room Interior - only when inside a skill room */}
    </group>
  )
}

interface SkillRoomInteriorProps {
  skill: Skill
  skillIndex: number
  onExit: () => void
}

function SkillRoomInterior({ skill, skillIndex, onExit }: SkillRoomInteriorProps) {
  const color = categoryColors[skill.category] || '#64748b'

  return (
    <group>
      <mesh position={[0, FLOOR_HEIGHT / 2, 0]}>
        <boxGeometry args={[FLOOR_WIDTH - 2, FLOOR_HEIGHT - 0.5, FLOOR_DEPTH - 2]} />
        <meshStandardMaterial
          color="#0a0a0f"
          transparent
          opacity={0.9}
          side={THREE.BackSide}
        />
      </mesh>

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <group position={[0, 2.8, 0]}>
          <Text
            fontSize={1.2}
            color={color}
            anchorX="center"
            anchorY="middle"
          >
            {skill.name}
          </Text>
        </group>
      </Float>

      <Text
        position={[0, 1.8, 0]}
        fontSize={0.5}
        color="#94a3b8"
        anchorX="center"
        anchorY="middle"
      >
        {`دسته‌بندی: ${skill.category}`}
      </Text>

      <mesh position={[0, 3.8, 0]}>
        <ringGeometry args={[0.5, 0.7, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
        />
      </mesh>
      <Text
        position={[0, 3.8, 0.1]}
        fontSize={0.35}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {`${skillIndex + 1}`}
      </Text>

      <Html
        position={[0, 0.3, 0]}
        center
        transform
        style={{
          width: '400px',
          pointerEvents: 'auto',
        }}
      >
        <div className="bg-gray-900/95 backdrop-blur-md border border-blue-500/30 rounded-lg p-6 shadow-2xl text-center">
          <h3 className="text-2xl font-bold text-white mb-3">{skill.name}</h3>
          <p className="text-gray-400 mb-4">
            مهارت در دسته‌بندی {skill.category}
          </p>
          <div 
            className="inline-block px-4 py-2 rounded-full text-sm font-medium"
            style={{ backgroundColor: color, color: 'white' }}
          >
            {skill.category}
          </div>
        </div>
      </Html>

      <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
        <group position={[0, -1.8, 4]}>
          <mesh
            onClick={onExit}
            onPointerOver={() => {
              document.body.style.cursor = 'pointer'
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'default'
            }}
          >
            <boxGeometry args={[2.5, 0.7, 0.15]} />
            <meshStandardMaterial
              color="#ef4444"
              emissive="#dc2626"
              emissiveIntensity={0.5}
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
          <Text
            position={[0, 0, 0.1]}
            fontSize={0.25}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            بازگشت
          </Text>
        </group>
      </Float>

      <pointLight
        position={[0, 3.5, 0]}
        intensity={1.2}
        color={color}
        distance={12}
      />
    </group>
  )
}
