'use client'

import { useRef } from 'react'
import * as THREE from 'three'

interface StaircaseProps {
  position: [number, number, number]
  fromFloor: number
  toFloor: number
  currentFloor: number
  onClimb: () => void
  onDescend: () => void
}

export const FLOOR_HEIGHT = 5
export const STAIR_COUNT_PER_FLIGHT = 8
export const STAIR_WIDTH = 2.0
export const STAIR_DEPTH = 0.35
export const STAIR_HEIGHT = (FLOOR_HEIGHT / 2) / STAIR_COUNT_PER_FLIGHT
export const LANDING_SIZE = 2.5

export default function Staircase({
  position,
  fromFloor,
  toFloor,
  currentFloor,
}: StaircaseProps) {
  const staircaseRef = useRef<THREE.Group>(null)
  const flightLength = STAIR_COUNT_PER_FLIGHT * STAIR_DEPTH
  const halfFloorHeight = FLOOR_HEIGHT / 2
  const railHeight = 0.95
  const isNearbyFloor = Math.abs(currentFloor - fromFloor) <= 1

  const createGlassBalustrade = (
    startX: number,
    startY: number,
    startZ: number,
    endX: number,
    endY: number,
    endZ: number
  ) => {
    const length = Math.sqrt(
      Math.pow(endX - startX, 2) +
      Math.pow(endY - startY, 2) +
      Math.pow(endZ - startZ, 2)
    )
    const midX = (startX + endX) / 2
    const midY = (startY + endY) / 2 + railHeight / 2
    const midZ = (startZ + endZ) / 2

    const angleY = Math.atan2(endX - startX, endZ - startZ)
    const horizontalDist = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endZ - startZ, 2))
    const angleX = -Math.atan2(endY - startY, horizontalDist)

    return (
      <group position={[midX, midY, midZ]} rotation={[angleX, angleY, 0]}>
        {/* Tempered Glass Panel */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.02, railHeight * 0.8, length]} />
          <meshPhysicalMaterial
            color="#bae6fd"
            transparent
            opacity={0.3}
            roughness={0.1}
            metalness={0.1}
          />
        </mesh>
        {/* Top Stainless Handrail */}
        <mesh position={[0, railHeight / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, length, 8]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.15} />
        </mesh>
        {/* Bottom mounting shoe */}
        <mesh position={[0, -railHeight / 2 + 0.05, 0]}>
          <boxGeometry args={[0.04, 0.08, length]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>
    )
  }

  return (
    <group ref={staircaseRef} position={position}>
      {/* First flight - steps climbing along +X direction */}
      <group position={[0, 0, 0]}>
        {Array.from({ length: STAIR_COUNT_PER_FLIGHT }).map((_, i) => {
          const y = i * STAIR_HEIGHT
          const x = i * STAIR_DEPTH
          return (
            <group key={`f1-${i}`}>
              {/* Main Step Tread */}
              <mesh position={[x + STAIR_DEPTH / 2, y + STAIR_HEIGHT / 2, 0]} castShadow receiveShadow>
                <boxGeometry args={[STAIR_DEPTH, STAIR_HEIGHT, STAIR_WIDTH]} />
                <meshStandardMaterial
                  color="#1e293b"
                  metalness={0.5}
                  roughness={0.5}
                />
              </mesh>
              {/* Step Nosing & LED Underglow Strip */}
              <mesh position={[x + STAIR_DEPTH, y + STAIR_HEIGHT - 0.02, 0]}>
                <boxGeometry args={[0.04, 0.02, STAIR_WIDTH * 0.95]} />
                <meshBasicMaterial color="#38bdf8" />
              </mesh>
            </group>
          )
        })}

        {/* Railings */}
        <group position={[0, 0, -STAIR_WIDTH / 2 - 0.05]}>
          {createGlassBalustrade(0, 0, 0, flightLength, halfFloorHeight, 0)}
        </group>
        <group position={[0, 0, STAIR_WIDTH / 2 + 0.05]}>
          {createGlassBalustrade(0, 0, 0, flightLength, halfFloorHeight, 0)}
        </group>
      </group>

      {/* Mid Landing */}
      <group position={[flightLength, halfFloorHeight, 0]}>
        {/* Landing Slab */}
        <mesh position={[LANDING_SIZE / 2, 0, -LANDING_SIZE / 2]} receiveShadow>
          <boxGeometry args={[LANDING_SIZE, 0.15, LANDING_SIZE]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.4}
            roughness={0.4}
          />
        </mesh>
        {/* Perimeter Inset Trim */}
        <mesh position={[LANDING_SIZE / 2, 0.08, -LANDING_SIZE / 2]}>
          <boxGeometry args={[LANDING_SIZE * 0.95, 0.01, LANDING_SIZE * 0.95]} />
          <meshStandardMaterial
            color="#334155"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Landing Railings */}
        <group position={[LANDING_SIZE + 0.05, 0, -LANDING_SIZE / 2]}>
          {createGlassBalustrade(0, 0, -LANDING_SIZE / 2, 0, 0, LANDING_SIZE / 2)}
        </group>
        <group position={[0, 0, STAIR_WIDTH / 2 + 0.05]}>
          {createGlassBalustrade(0, 0, 0, LANDING_SIZE, 0, 0)}
        </group>
        <group position={[0, 0, -LANDING_SIZE - 0.05]}>
          {createGlassBalustrade(STAIR_WIDTH / 2, 0, 0, LANDING_SIZE, 0, 0)}
        </group>
      </group>

      {/* Second flight - steps climbing along -Z direction */}
      <group position={[flightLength + LANDING_SIZE / 2 - STAIR_WIDTH / 2, halfFloorHeight, -LANDING_SIZE]}>
        {Array.from({ length: STAIR_COUNT_PER_FLIGHT }).map((_, i) => {
          const y = i * STAIR_HEIGHT
          const z = -i * STAIR_DEPTH
          return (
            <group key={`f2-${i}`}>
              <mesh position={[0, y + STAIR_HEIGHT / 2, z - STAIR_DEPTH / 2]} castShadow receiveShadow>
                <boxGeometry args={[STAIR_WIDTH, STAIR_HEIGHT, STAIR_DEPTH]} />
                <meshStandardMaterial
                  color="#1e293b"
                  metalness={0.5}
                  roughness={0.5}
                />
              </mesh>
              {/* Step Nosing & LED Underglow */}
              <mesh position={[0, y + STAIR_HEIGHT - 0.02, z - STAIR_DEPTH]}>
                <boxGeometry args={[STAIR_WIDTH * 0.95, 0.02, 0.04]} />
                <meshBasicMaterial color="#38bdf8" />
              </mesh>
            </group>
          )
        })}

        {/* Railings */}
        <group position={[-STAIR_WIDTH / 2 - 0.05, 0, 0]}>
          {createGlassBalustrade(0, 0, 0, 0, halfFloorHeight, -flightLength)}
        </group>
        <group position={[STAIR_WIDTH / 2 + 0.05, 0, 0]}>
          {createGlassBalustrade(0, 0, 0, 0, halfFloorHeight, -flightLength)}
        </group>
      </group>
    </group>
  )
}
