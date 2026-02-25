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
  const railHeight = 1.0
  const railPostSpacing = 0.4

  const createRailingPosts = (startX: number, startY: number, startZ: number, endX: number, endY: number, endZ: number, count: number) => {
    const posts = []
    for (let i = 0; i <= count; i++) {
      const t = i / count
      const x = startX + (endX - startX) * t
      const y = startY + (endY - startY) * t
      const z = startZ + (endZ - startZ) * t
      posts.push(
        <mesh key={i} position={[x, y + railHeight / 2, z]}>
          <cylinderGeometry args={[0.025, 0.025, railHeight, 8]} />
          <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.1} />
        </mesh>
      )
    }
    return posts
  }

  const createHandrail = (startX: number, startY: number, startZ: number, endX: number, endY: number, endZ: number) => {
    const length = Math.sqrt(
      Math.pow(endX - startX, 2) + 
      Math.pow(endY - startY, 2) + 
      Math.pow(endZ - startZ, 2)
    )
    const midX = (startX + endX) / 2
    const midY = (startY + endY) / 2 + railHeight
    const midZ = (startZ + endZ) / 2
    
    const angleY = Math.atan2(endX - startX, endZ - startZ)
    const horizontalDist = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endZ - startZ, 2))
    const angleX = -Math.atan2(endY - startY, horizontalDist)

    return (
      <mesh position={[midX, midY, midZ]} rotation={[angleX, angleY, 0]}>
        <boxGeometry args={[0.05, 0.05, length]} />
        <meshStandardMaterial
          color="#64748b"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    )
  }

  return (
    <group ref={staircaseRef} position={position}>
      {/* First flight - steps +X */}
      <group position={[0, 0, 0]}>
        {Array.from({ length: STAIR_COUNT_PER_FLIGHT }).map((_, i) => {
          const y = i * STAIR_HEIGHT
          const x = i * STAIR_DEPTH
          return (
            <group key={`f1-${i}`}>
              <mesh position={[x + STAIR_DEPTH / 2, y + STAIR_HEIGHT / 2, 0]} castShadow receiveShadow>
                <boxGeometry args={[STAIR_DEPTH, STAIR_HEIGHT, STAIR_WIDTH]} />
                <meshStandardMaterial color="#2a2a35" metalness={0.4} roughness={0.6} />
              </mesh>
            </group>
          )
        })}
        <group position={[0, 0, -STAIR_WIDTH / 2 - 0.05]}>
          {createRailingPosts(0, 0, 0, flightLength, halfFloorHeight, 0, Math.floor(flightLength / railPostSpacing))}
          {createHandrail(0, 0, 0, flightLength, halfFloorHeight, 0)}
        </group>
        <group position={[0, 0, STAIR_WIDTH / 2 + 0.05]}>
          {createRailingPosts(0, 0, 0, flightLength, halfFloorHeight, 0, Math.floor(flightLength / railPostSpacing))}
          {createHandrail(0, 0, 0, flightLength, halfFloorHeight, 0)}
        </group>
      </group>

      {/* Landing */}
      <group position={[flightLength, halfFloorHeight, 0]}>
        <mesh position={[LANDING_SIZE / 2, 0, -LANDING_SIZE / 2]} receiveShadow>
          <boxGeometry args={[LANDING_SIZE, 0.12, LANDING_SIZE]} />
          <meshStandardMaterial color="#252530" metalness={0.4} roughness={0.6} />
        </mesh>
        <group position={[LANDING_SIZE + 0.05, 0, -LANDING_SIZE / 2]}>
          {createRailingPosts(0, 0, -LANDING_SIZE / 2, 0, 0, LANDING_SIZE / 2, 5)}
          {createHandrail(0, 0, -LANDING_SIZE / 2, 0, 0, LANDING_SIZE / 2)}
        </group>
        <group position={[0, 0, STAIR_WIDTH / 2 + 0.05]}>
          {createRailingPosts(0, 0, 0, LANDING_SIZE, 0, 0, 5)}
          {createHandrail(0, 0, 0, LANDING_SIZE, 0, 0)}
        </group>
        <group position={[0, 0, -LANDING_SIZE - 0.05]}>
          {createRailingPosts(STAIR_WIDTH / 2, 0, 0, LANDING_SIZE, 0, 0, 4)}
          {createHandrail(STAIR_WIDTH / 2, 0, 0, LANDING_SIZE, 0, 0)}
        </group>
      </group>

      {/* Second flight - steps -Z */}
      <group position={[flightLength + LANDING_SIZE / 2 - STAIR_WIDTH / 2, halfFloorHeight, -LANDING_SIZE]}>
        {Array.from({ length: STAIR_COUNT_PER_FLIGHT }).map((_, i) => {
          const y = i * STAIR_HEIGHT
          const z = -i * STAIR_DEPTH
          return (
            <group key={`f2-${i}`}>
              <mesh position={[0, y + STAIR_HEIGHT / 2, z - STAIR_DEPTH / 2]} castShadow receiveShadow>
                <boxGeometry args={[STAIR_WIDTH, STAIR_HEIGHT, STAIR_DEPTH]} />
                <meshStandardMaterial color="#2a2a35" metalness={0.4} roughness={0.6} />
              </mesh>
            </group>
          )
        })}
        <group position={[-STAIR_WIDTH / 2 - 0.05, 0, 0]}>
          {createRailingPosts(0, 0, 0, 0, halfFloorHeight, -flightLength, Math.floor(flightLength / railPostSpacing))}
          {createHandrail(0, 0, 0, 0, halfFloorHeight, -flightLength)}
        </group>
        <group position={[STAIR_WIDTH / 2 + 0.05, 0, 0]}>
          {createRailingPosts(0, 0, 0, 0, halfFloorHeight, -flightLength, Math.floor(flightLength / railPostSpacing))}
          {createHandrail(0, 0, 0, 0, halfFloorHeight, -flightLength)}
        </group>
      </group>
    </group>
  )
}
