'use client'

import { useRef } from 'react'
import { Text, Float, Html } from '@react-three/drei'
import * as THREE from 'three'
import { ViewMode } from '../main/Main3DExperience'
import { skills, Skill } from '@/data/skills'
import { projects, Project } from '@/data/projects'
import { experiences } from '@/data/experience'
import SkillDoorsAroundWalls from './SkillDoorsAroundWalls'
import {
  ReceptionDesk,
  CoffeeMachine,
  LoungeArea,
  DeveloperWorkstation,
  PottedPlant,
  Bookshelf,
  Telescope,
} from './Furniture'
import { playClickSound } from '@/lib/audio'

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
  onSelectProject?: (project: Project) => void
  onInteractWorkstation?: () => void
  onLookTelescope?: () => void
  onBrewCoffee?: () => void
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

// Floor palettes
const FLOOR_PALETTE: Record<number, { floor: string; walls: string; ceiling: string; accent: string }> = {
  0: { floor: '#0f172a', walls: '#1e293b', ceiling: '#090d16', accent: '#38bdf8' }, // Lobby
  1: { floor: '#111827', walls: '#1f2937', ceiling: '#0b0f17', accent: '#60a5fa' }, // Skills
  2: { floor: '#1e1b4b', walls: '#2e1065', ceiling: '#090d16', accent: '#a855f7' }, // About
  3: { floor: '#022c22', walls: '#064e3b', ceiling: '#090d16', accent: '#10b981' }, // Experience
  4: { floor: '#172554', walls: '#1e3a8a', ceiling: '#090d16', accent: '#38bdf8' }, // Projects
  5: { floor: '#451a03', walls: '#78350f', ceiling: '#090d16', accent: '#f59e0b' }, // Penthouse Lounge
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
  onSelectProject,
  onInteractWorkstation,
  onLookTelescope,
  onBrewCoffee,
}: FloorProps) {
  const floorRef = useRef<THREE.Group>(null)
  const palette = FLOOR_PALETTE[floorNumber] ?? FLOOR_PALETTE[0]
  const floorColor = palette.floor
  const wallColor = palette.walls
  const ceilingColor = palette.ceiling
  const accentColor = palette.accent

  const isSkillsFloor = section?.id === 'skills'
  const isAboutFloor = section?.id === 'about'
  const isExpFloor = section?.id === 'experience'
  const isProjFloor = section?.id === 'projects'
  const isContactFloor = section?.id === 'contact'

  const isInSkillRoom = isSkillsFloor && currentSkillRoomIndex !== null && skillViewMode === 'room'
  const currentSkill = isInSkillRoom ? skills[currentSkillRoomIndex!] : null

  return (
    <group ref={floorRef} position={position}>
      {/* ============ POLISHED FLOOR SURFACE ============ */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.01, 0]}
        receiveShadow
      >
        <planeGeometry args={[FLOOR_WIDTH, FLOOR_DEPTH]} />
        <meshStandardMaterial
          color={floorColor}
          roughness={0.25}
          metalness={0.4}
        />
      </mesh>

      {/* Modern Floor Tile Grid / Inset Borders */}
      {isCurrentFloor && (
        <group position={[0, 0.02, 0]}>
          {Array.from({ length: 15 }).map((_, i) => (
            <mesh key={`h-${i}`} position={[0, 0, -FLOOR_DEPTH / 2 + i * 2]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[FLOOR_WIDTH, 0.02]} />
              <meshBasicMaterial color="#334155" transparent opacity={0.25} depthWrite={false} />
            </mesh>
          ))}
          {Array.from({ length: 15 }).map((_, i) => (
            <mesh key={`v-${i}`} position={[-FLOOR_WIDTH / 2 + i * 2, 0, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
              <planeGeometry args={[FLOOR_DEPTH, 0.02]} />
              <meshBasicMaterial color="#334155" transparent opacity={0.25} depthWrite={false} />
            </mesh>
          ))}
        </group>
      )}

      {/* Perimeter Aluminum Baseboard */}
      <mesh position={[0, 0.1, -FLOOR_DEPTH / 2 + 0.05]}>
        <boxGeometry args={[FLOOR_WIDTH, 0.18, 0.08]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.1, FLOOR_DEPTH / 2 - 0.05]}>
        <boxGeometry args={[FLOOR_WIDTH, 0.18, 0.08]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[-FLOOR_WIDTH / 2 + 0.05, 0.1, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[FLOOR_DEPTH, 0.18, 0.08]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* ============ CEILING WITH RECESSED LIGHTING ============ */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, FLOOR_HEIGHT, 0]}
        receiveShadow
      >
        <planeGeometry args={[FLOOR_WIDTH, FLOOR_DEPTH]} />
        <meshStandardMaterial
          color={ceilingColor}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* Architectural Ceiling Recessed Spotlights */}
      {[
        [-7, -7], [0, -7], [7, -7],
        [-7, 0], [0, 0], [7, 0],
        [-7, 7], [0, 7], [7, 7],
      ].map(([lx, lz], i) => (
        <group key={`light-${i}`}>
          <pointLight
            position={[lx, FLOOR_HEIGHT - 0.3, lz]}
            intensity={isCurrentFloor ? 0.75 : 0.25}
            color="#fff8eb"
            distance={11}
            decay={2}
          />
          {/* Round Fixture */}
          <mesh position={[lx, FLOOR_HEIGHT - 0.04, lz]}>
            <cylinderGeometry args={[0.25, 0.25, 0.06, 16]} />
            <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.3} />
          </mesh>
          {/* Glowing Lens */}
          <mesh position={[lx, FLOOR_HEIGHT - 0.07, lz]}>
            <cylinderGeometry args={[0.2, 0.2, 0.01, 16]} />
            <meshBasicMaterial color="#fef08a" />
          </mesh>
        </group>
      ))}

      {/* ========================================================
          WALLS WITH PANORAMIC CITY WINDOWS & DOORS
         ======================================================== */}

      {/* 1. NORTH WALL (Z = -FLOOR_DEPTH / 2): Large Panoramic Window overlooking city */}
      <group position={[0, FLOOR_HEIGHT / 2, -FLOOR_DEPTH / 2]}>
        {/* Left Solid Wall Panel */}
        <mesh position={[-FLOOR_WIDTH / 2 + 2.5, 0, 0]} receiveShadow>
          <boxGeometry args={[5, FLOOR_HEIGHT, 0.3]} />
          <meshStandardMaterial color={wallColor} roughness={0.6} />
        </mesh>
        {/* Right Solid Wall Panel */}
        <mesh position={[FLOOR_WIDTH / 2 - 2.5, 0, 0]} receiveShadow>
          <boxGeometry args={[5, FLOOR_HEIGHT, 0.3]} />
          <meshStandardMaterial color={wallColor} roughness={0.6} />
        </mesh>
        {/* Top Header */}
        <mesh position={[0, FLOOR_HEIGHT / 2 - 0.35, 0]}>
          <boxGeometry args={[18, 0.7, 0.3]} />
          <meshStandardMaterial color={wallColor} roughness={0.6} />
        </mesh>
        {/* Bottom Sill */}
        <mesh position={[0, -FLOOR_HEIGHT / 2 + 0.45, 0]}>
          <boxGeometry args={[18, 0.9, 0.3]} />
          <meshStandardMaterial color={wallColor} roughness={0.6} />
        </mesh>

        {/* Large City Viewing Window Glass Panel */}
        <mesh position={[0, 0.1, 0]}>
          <planeGeometry args={[18, FLOOR_HEIGHT - 1.6]} />
          <meshPhysicalMaterial
            color="#bae6fd"
            transparent
            opacity={0.25}
            roughness={0.05}
            metalness={0.1}
            transmission={0.75}
            ior={1.5}
          />
        </mesh>
        {/* Window Mullions Grid */}
        {[-6, -2, 2, 6].map((mx) => (
          <mesh key={`nmull-${mx}`} position={[mx, 0.1, 0.06]}>
            <boxGeometry args={[0.08, FLOOR_HEIGHT - 1.6, 0.1]} />
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.15} />
          </mesh>
        ))}
        {/* Horizontal Mullion */}
        <mesh position={[0, 0.8, 0.06]}>
          <boxGeometry args={[18, 0.08, 0.1]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.15} />
        </mesh>
      </group>

      {/* 2. WEST WALL (X = -FLOOR_WIDTH / 2): Full Panoramic Curtain Wall */}
      <group position={[-FLOOR_WIDTH / 2, FLOOR_HEIGHT / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        {/* Top & Bottom Concrete Sills */}
        <mesh position={[0, FLOOR_HEIGHT / 2 - 0.3, 0]}>
          <boxGeometry args={[FLOOR_DEPTH, 0.6, 0.3]} />
          <meshStandardMaterial color={wallColor} roughness={0.6} />
        </mesh>
        <mesh position={[0, -FLOOR_HEIGHT / 2 + 0.4, 0]}>
          <boxGeometry args={[FLOOR_DEPTH, 0.8, 0.3]} />
          <meshStandardMaterial color={wallColor} roughness={0.6} />
        </mesh>
        {/* Full-width Glass */}
        <mesh position={[0, 0.05, 0]}>
          <planeGeometry args={[FLOOR_DEPTH - 1.5, FLOOR_HEIGHT - 1.4]} />
          <meshPhysicalMaterial
            color="#bae6fd"
            transparent
            opacity={0.25}
            roughness={0.05}
            metalness={0.1}
            transmission={0.75}
            ior={1.5}
          />
        </mesh>
        {/* Vertical Mullions */}
        {[-9, -4.5, 0, 4.5, 9].map((mx) => (
          <mesh key={`wmull-${mx}`} position={[mx, 0.05, 0.06]}>
            <boxGeometry args={[0.08, FLOOR_HEIGHT - 1.4, 0.1]} />
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.15} />
          </mesh>
        ))}
      </group>

      {/* 3. SOUTH WALL (Z = FLOOR_DEPTH / 2): Modern Feature Slat Wall with Window */}
      <group position={[0, FLOOR_HEIGHT / 2, FLOOR_DEPTH / 2]} rotation={[0, Math.PI, 0]}>
        {/* Solid Main Wall Body */}
        <mesh position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[FLOOR_WIDTH, FLOOR_HEIGHT]} />
          <meshStandardMaterial color={wallColor} roughness={0.7} />
        </mesh>
        {/* Architectural Oak Wood Slats on Side Sections */}
        {[-10, -9.5, -9, -8.5, -8, -7.5, 7.5, 8, 8.5, 9, 9.5, 10].map((sx, i) => (
          <mesh key={`slat-${i}`} position={[sx, 0, 0.04]}>
            <boxGeometry args={[0.2, FLOOR_HEIGHT * 0.9, 0.04]} />
            <meshStandardMaterial color="#78350f" roughness={0.5} />
          </mesh>
        ))}
        {/* Ambient LED Cove Strip above wood slats */}
        <mesh position={[0, FLOOR_HEIGHT / 2 - 0.2, 0.06]}>
          <boxGeometry args={[FLOOR_WIDTH * 0.85, 0.04, 0.04]} />
          <meshBasicMaterial color={accentColor} />
        </mesh>
      </group>

      {/* 4. EAST WALL (X = FLOOR_WIDTH / 2): Wall with Door to Walkway / Staircase */}
      <group position={[FLOOR_WIDTH / 2, FLOOR_HEIGHT / 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        {/* North Wall Segment (Z from -FLOOR_DEPTH/2 to -2) */}
        <mesh position={[-7.5, 0, 0]}>
          <boxGeometry args={[13, FLOOR_HEIGHT, 0.3]} />
          <meshStandardMaterial color={wallColor} roughness={0.6} />
        </mesh>
        {/* South Wall Segment (Z from 2 to FLOOR_DEPTH/2) */}
        <mesh position={[7.5, 0, 0]}>
          <boxGeometry args={[13, FLOOR_HEIGHT, 0.3]} />
          <meshStandardMaterial color={wallColor} roughness={0.6} />
        </mesh>
        {/* Door Header Above Walkway Doorway */}
        <mesh position={[0, FLOOR_HEIGHT / 2 - 0.5, 0]}>
          <boxGeometry args={[2.8, 1.0, 0.3]} />
          <meshStandardMaterial color={wallColor} roughness={0.6} />
        </mesh>

        {/* Architectural Glass Entrance Door Frame */}
        <group position={[0, -0.5, 0]}>
          {/* Outer Metal Frame */}
          <mesh position={[-1.3, 0, 0.02]}>
            <boxGeometry args={[0.08, 3.2, 0.15]} />
            <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[1.3, 0, 0.02]}>
            <boxGeometry args={[0.08, 3.2, 0.15]} />
            <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, 1.6, 0.02]}>
            <boxGeometry args={[2.68, 0.08, 0.15]} />
            <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
          </mesh>

          {/* Door Glass Panels */}
          <mesh position={[-0.62, 0, 0.02]}>
            <boxGeometry args={[1.2, 3.1, 0.03]} />
            <meshPhysicalMaterial
              color="#bae6fd"
              transparent
              opacity={0.3}
              roughness={0.05}
              metalness={0.1}
            />
          </mesh>
          <mesh position={[0.62, 0, 0.02]}>
            <boxGeometry args={[1.2, 3.1, 0.03]} />
            <meshPhysicalMaterial
              color="#bae6fd"
              transparent
              opacity={0.3}
              roughness={0.05}
              metalness={0.1}
            />
          </mesh>

          {/* Stainless Steel Vertical Pull Handles */}
          <mesh position={[-0.1, 0, 0.08]}>
            <cylinderGeometry args={[0.02, 0.02, 0.9, 8]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[0.1, 0, 0.08]}>
            <cylinderGeometry args={[0.02, 0.02, 0.9, 8]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.1} />
          </mesh>
        </group>
      </group>

      {/* ========================================================
          FLOOR SPECIFIC ACCESSORIES & CONTENT
         ======================================================== */}

      {/* ----------------- FLOOR 0: LOBBY ----------------- */}
      {isLobby && (
        <group>
          {/* Main Reception Desk */}
          <ReceptionDesk position={[0, 0, -5]} />

          {/* Coffee Bar Counter & Interactive Espresso Machine */}
          <CoffeeMachine position={[-8, 0, 0]} onBrew={onBrewCoffee} />

          {/* Luxury Lounge Waiting Area */}
          <LoungeArea position={[5, 0, 2]} />

          {/* Fiddle Leaf Fig Potted Plants */}
          <PottedPlant position={[-11, 0, -11]} />
          <PottedPlant position={[11, 0, -11]} />
          <PottedPlant position={[-5, 0, 6]} />

          {/* Bookshelf / Portfolio Showcase */}
          <Bookshelf position={[10, 0, 9]} />

          {/* Lobby Welcome Directory Board */}
          <group position={[0, 2.5, 12]}>
            <mesh>
              <boxGeometry args={[4.5, 2.2, 0.15]} />
              <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.5} />
            </mesh>
            <Text position={[0, 0.65, 0.1]} fontSize={0.24} color="#38bdf8" anchorX="center">
              راهنمای طبقات برج مهندسی سعید شمس
            </Text>
            <Text position={[0, 0.25, 0.1]} fontSize={0.14} color="#e2e8f0" anchorX="center">
              طبقه ۱: مهارت‌ها (Skills) • طبقه ۲: درباره من (About)
            </Text>
            <Text position={[0, -0.05, 0.1]} fontSize={0.14} color="#e2e8f0" anchorX="center">
              طبقه ۳: سوابق کاری (Experience) • طبقه ۴: پروژه‌ها (Projects)
            </Text>
            <Text position={[0, -0.35, 0.1]} fontSize={0.14} color="#e2e8f0" anchorX="center">
              طبقه ۵: پنت‌هاوس و ارتباط (Contact & Skyline Lounge)
            </Text>
          </group>
        </group>
      )}

      {/* ----------------- FLOOR 1: SKILLS FLOOR ----------------- */}
      {isSkillsFloor && (
        <group>
          {/* Plants and workstation at corner */}
          <PottedPlant position={[-10, 0, -10]} />
          <PottedPlant position={[10, 0, -10]} />

          {/* Skills Doors Around Walls */}
          {isCurrentFloor && onEnterSkillRoom && !isInSkillRoom && (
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
          {isCurrentFloor && isInSkillRoom && currentSkill && onExitSkillRoom && (
            <SkillRoomInterior
              skill={currentSkill}
              skillIndex={currentSkillRoomIndex!}
              onExit={onExitSkillRoom}
            />
          )}
        </group>
      )}

      {/* ----------------- FLOOR 2: ABOUT ME STUDIO ----------------- */}
      {isAboutFloor && (
        <group>
          {/* Developer Workstation */}
          <DeveloperWorkstation position={[0, 0, -3]} onInteract={onInteractWorkstation} />

          {/* Bookshelf Library Unit */}
          <Bookshelf position={[-8, 0, -6]} />

          {/* Lounge Area */}
          <LoungeArea position={[6, 0, 4]} />

          {/* Potted Plants */}
          <PottedPlant position={[-10, 0, 8]} />
          <PottedPlant position={[10, 0, -9]} />

          {/* 3D Floating Quality Cards */}
          {[
            { icon: '📚', title: 'یادگیری مستمر', desc: 'Continuous Learning' },
            { icon: '🧩', title: 'حل مسئله', desc: 'Problem Solving' },
            { icon: '🤝', title: 'کار تیمی', desc: 'Team Collaboration' },
            { icon: '✨', title: 'کیفیت کد', desc: 'Clean Architecture' },
          ].map((quality, i) => {
            const angle = (i / 4) * Math.PI * 2
            const radius = 6
            const qx = Math.cos(angle) * radius
            const qz = Math.sin(angle) * radius

            return (
              <Float key={i} speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
                <group position={[qx, 2.2, qz]}>
                  <mesh>
                    <boxGeometry args={[2.0, 1.4, 0.12]} />
                    <meshStandardMaterial
                      color="#1e293b"
                      emissive="#6366f1"
                      emissiveIntensity={0.25}
                      metalness={0.7}
                      roughness={0.3}
                    />
                  </mesh>
                  <Text position={[0, 0.35, 0.08]} fontSize={0.35} anchorX="center">
                    {quality.icon}
                  </Text>
                  <Text position={[0, -0.05, 0.08]} fontSize={0.16} color="#ffffff" anchorX="center">
                    {quality.title}
                  </Text>
                  <Text position={[0, -0.35, 0.08]} fontSize={0.12} color="#94a3b8" anchorX="center">
                    {quality.desc}
                  </Text>
                </group>
              </Float>
            )
          })}
        </group>
      )}

      {/* ----------------- FLOOR 3: EXPERIENCE GALLERY ----------------- */}
      {isExpFloor && (
        <group>
          {/* Lounge Area */}
          <LoungeArea position={[0, 0, 5]} />
          <PottedPlant position={[-10, 0, -10]} />
          <PottedPlant position={[10, 0, -10]} />

          {/* Experience Timeline Showcases */}
          {experiences.map((exp, i) => (
            <group key={i} position={[(i - 0.5) * 6, 2.2, -4]}>
              <mesh castShadow>
                <boxGeometry args={[4.8, 3.2, 0.2]} />
                <meshStandardMaterial
                  color="#0f172a"
                  metalness={0.7}
                  roughness={0.3}
                />
              </mesh>
              <mesh position={[0, 0, 0.11]}>
                <planeGeometry args={[4.6, 3.0]} />
                <meshStandardMaterial color="#1e293b" roughness={0.5} />
              </mesh>
              <Text position={[0, 1.0, 0.15]} fontSize={0.26} color="#10b981" anchorX="center">
                {exp.title}
              </Text>
              <Text position={[0, 0.6, 0.15]} fontSize={0.18} color="#ffffff" anchorX="center">
                {exp.company} • {exp.period}
              </Text>
              <Text position={[0, 0.1, 0.15]} fontSize={0.13} color="#cbd5e1" anchorX="center" maxWidth={4.2}>
                {exp.description[0]}
              </Text>
              <Text position={[0, -0.4, 0.15]} fontSize={0.13} color="#94a3b8" anchorX="center" maxWidth={4.2}>
                {exp.description[1]}
              </Text>
              {/* Tech Tags */}
              <Text position={[0, -0.95, 0.15]} fontSize={0.13} color="#38bdf8" anchorX="center">
                {exp.technologies.join(' • ')}
              </Text>
            </group>
          ))}
        </group>
      )}

      {/* ----------------- FLOOR 4: PROJECTS SHOWCASE ----------------- */}
      {isProjFloor && (
        <group>
          <PottedPlant position={[-11, 0, -11]} />
          <PottedPlant position={[11, 0, -11]} />

          {/* 3D Interactive Project Showcases */}
          {projects.map((proj, i) => {
            const px = (i - 1) * 7.5
            const pz = -2
            return (
              <group
                key={i}
                position={[px, 0, pz]}
                onClick={(e) => {
                  e.stopPropagation()
                  playClickSound()
                  onSelectProject?.(proj)
                }}
                onPointerOver={() => {
                  document.body.style.cursor = 'pointer'
                }}
                onPointerOut={() => {
                  document.body.style.cursor = 'default'
                }}
              >
                {/* Pedestal Base */}
                <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
                  <boxGeometry args={[4.0, 1.2, 2.0]} />
                  <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.6} />
                </mesh>
                {/* Glowing Trim */}
                <mesh position={[0, 1.21, 0]}>
                  <boxGeometry args={[4.05, 0.04, 2.05]} />
                  <meshBasicMaterial color="#38bdf8" />
                </mesh>

                {/* Floating Holographic Project Display */}
                <Float speed={2} rotationIntensity={0.15} floatIntensity={0.25}>
                  <group position={[0, 2.2, 0]}>
                    <mesh>
                      <boxGeometry args={[3.6, 2.0, 0.1]} />
                      <meshStandardMaterial
                        color="#1e293b"
                        emissive="#0284c7"
                        emissiveIntensity={0.3}
                        metalness={0.8}
                        roughness={0.2}
                      />
                    </mesh>
                    <Text position={[0, 0.55, 0.08]} fontSize={0.24} color="#38bdf8" anchorX="center">
                      {proj.title}
                    </Text>
                    <Text position={[0, 0.1, 0.08]} fontSize={0.13} color="#e2e8f0" anchorX="center" maxWidth={3.2}>
                      {proj.description.substring(0, 90)}...
                    </Text>
                    {/* Technologies Tag */}
                    <Text position={[0, -0.4, 0.08]} fontSize={0.12} color="#f59e0b" anchorX="center">
                      {proj.technologies.join(' • ')}
                    </Text>
                    {/* Click prompt */}
                    <Text position={[0, -0.7, 0.08]} fontSize={0.11} color="#67e8f9" anchorX="center">
                      🔍 برای مشاهده جزئیات پروژه کلیک کنید
                    </Text>
                  </group>
                </Float>
              </group>
            )
          })}
        </group>
      )}

      {/* ----------------- FLOOR 5: PENTHOUSE SKYLINE LOUNGE ----------------- */}
      {isContactFloor && (
        <group>
          {/* Rooftop Stargazing / City Viewing Telescope */}
          <Telescope position={[-8, 0, -8]} onLook={onLookTelescope} />

          {/* Penthouse Lounge Seating */}
          <LoungeArea position={[4, 0, -2]} />

          {/* Coffee Bar on Penthouse Terrace */}
          <CoffeeMachine position={[-8, 0, 4]} onBrew={onBrewCoffee} />

          {/* Bookshelf & Trophy Wall */}
          <Bookshelf position={[10, 0, 6]} />
          <PottedPlant position={[11, 0, -11]} />
          <PottedPlant position={[-11, 0, 10]} />

          {/* Interactive Contact & Social Media Terminal */}
          <group position={[0, 2.2, -6]}>
            <mesh>
              <boxGeometry args={[5.2, 2.6, 0.15]} />
              <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.6} />
            </mesh>
            <mesh position={[0, 0, 0.09]}>
              <planeGeometry args={[5.0, 2.4]} />
              <meshBasicMaterial color="#1e293b" />
            </mesh>
            <Text position={[0, 0.8, 0.12]} fontSize={0.26} color="#f59e0b" anchorX="center">
              ارتباط با سعید شمس • Get in Touch
            </Text>
            <Text position={[0, 0.35, 0.12]} fontSize={0.16} color="#ffffff" anchorX="center">
              ایمیل: shamssaeed2025@gmail.com
            </Text>
            <Text position={[0, -0.05, 0.12]} fontSize={0.15} color="#38bdf8" anchorX="center">
              گیت‌هاب: github.com/saeedshamc
            </Text>
            <Text position={[0, -0.45, 0.12]} fontSize={0.14} color="#10b981" anchorX="center">
              آماده همکاری در پروژه‌های جذاب و نوآورانه نرم‌افزاری
            </Text>
            <Text position={[0, -0.85, 0.12]} fontSize={0.12} color="#cbd5e1" anchorX="center">
              📍 ریموت / حضوری • فول‌استک و فرانت‌اند تخصصی
            </Text>
          </group>
        </group>
      )}
    </group>
  )
}

function SkillRoomInterior({
  skill,
  skillIndex,
  onExit,
}: {
  skill: Skill
  skillIndex: number
  onExit: () => void
}) {
  const color = categoryColors[skill.category] || '#64748b'

  return (
    <group>
      <mesh position={[0, FLOOR_HEIGHT / 2, 0]}>
        <boxGeometry args={[FLOOR_WIDTH - 2, FLOOR_HEIGHT - 0.5, FLOOR_DEPTH - 2]} />
        <meshStandardMaterial
          color="#0a0a0f"
          transparent
          opacity={0.88}
          side={THREE.BackSide}
        />
      </mesh>

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <group position={[0, 2.8, 0]}>
          <Text fontSize={1.2} color={color} anchorX="center" anchorY="middle">
            {skill.name}
          </Text>
        </group>
      </Float>

      <Text position={[0, 1.8, 0]} fontSize={0.5} color="#94a3b8" anchorX="center" anchorY="middle">
        {`دسته‌بندی: ${skill.category}`}
      </Text>

      <mesh position={[0, 3.8, 0]}>
        <ringGeometry args={[0.5, 0.7, 32]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </mesh>
      <Text position={[0, 3.8, 0.1]} fontSize={0.35} color="#ffffff" anchorX="center" anchorY="middle">
        {`${skillIndex + 1}`}
      </Text>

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
          <Text position={[0, 0, 0.1]} fontSize={0.25} color="#ffffff" anchorX="center" anchorY="middle">
            بازگشت به سالن
          </Text>
        </group>
      </Float>

      <pointLight position={[0, 3.5, 0]} intensity={1.2} color={color} distance={12} />
    </group>
  )
}
