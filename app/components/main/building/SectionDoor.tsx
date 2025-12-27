'use client'

import { useRef, useState } from 'react'
import { Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import DoorProximityDetector, { DoorProximityDetectorRef } from '../DoorProximityDetector'

interface SectionDoorProps {
  position: [number, number, number]
  rotation?: [number, number, number]
  color: string
  sectionName: string
  roomNumber: number
  onEnter: () => void
  isHovered: boolean
  onHover: (hovered: boolean) => void
  isLeft?: boolean
}

export default function SectionDoor({
  position,
  rotation = [0, 0, 0],
  color,
  sectionName,
  roomNumber,
  onEnter,
  isHovered,
  onHover,
  isLeft = false,
}: SectionDoorProps) {
  const [isNear, setIsNear] = useState(false)
  const groupRef = useRef<THREE.Group>(null)
  const detectorRef = useRef<DoorProximityDetectorRef>(null)

  useFrame(() => {
    if (groupRef.current && detectorRef.current) {
      // Get world position of door
      const worldPos = new THREE.Vector3()
      groupRef.current.getWorldPosition(worldPos)
      // Check proximity
      detectorRef.current.checkProximity(worldPos)
    }
  })

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Door Proximity Detector */}
      <DoorProximityDetector
        ref={detectorRef}
        onEnter={onEnter}
        onNearDoor={setIsNear}
        detectionDistance={2.5}
      />

      {/* Door Frame - Embedded in wall (doesn't move) */}
      <mesh position={[0, 0, -0.1]}>
        <boxGeometry args={[2.2, 3.2, 0.2]} />
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.5}
          roughness={0.6}
        />
      </mesh>

      {/* Door - Always closed, no animation, clickable */}
      <mesh
        onClick={(e) => {
          e.stopPropagation()
          if (isNear) {
            onEnter()
          }
        }}
        onPointerOver={() => {
          if (isNear) {
            document.body.style.cursor = 'pointer'
          }
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default'
        }}
      >
        <boxGeometry args={[2, 3, 0.15]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isNear ? 0.6 : 0.3}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Room Number - On door */}
      <mesh position={[0, 1.2, 0.075]}>
        <boxGeometry args={[0.5, 0.3, 0.01]} />
        <meshStandardMaterial
          color="#1e293b"
          emissive="#3b82f6"
          emissiveIntensity={0.5}
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>
      <Text
        position={[0, 1.2, 0.076]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {roomNumber}
      </Text>

      {/* Door Handle */}
      <mesh 
        position={[
          isLeft ? -0.8 : 0.8, 
          0, 
          0.08
        ]}
      >
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={isNear ? 0.8 : 0.5}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Enter Text - Show when near door */}
      {isNear && (
        <Text
          position={[0, 2.2, 0.2]}
          fontSize={0.18}
          color="#10b981"
          anchorX="center"
          anchorY="middle"
        >
          Press Enter or Click to Enter
        </Text>
      )}

      {/* Glow indicator when near */}
      {isNear && (
        <mesh position={[0, 1.5, 0.3]}>
          <boxGeometry args={[0.15, 0.15, 0.15]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#10b981"
            emissiveIntensity={1}
          />
        </mesh>
      )}
    </group>
  )
}

