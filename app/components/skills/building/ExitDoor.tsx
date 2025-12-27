'use client'

import { useRef, useState } from 'react'
import { Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import DoorProximityDetector, { DoorProximityDetectorRef } from '../../main/DoorProximityDetector'

interface ExitDoorProps {
  position: [number, number, number]
  onExit: () => void
}

export default function ExitDoor({
  position,
  onExit,
}: ExitDoorProps) {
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
    <group ref={groupRef} position={position}>
      {/* Door Proximity Detector */}
      <DoorProximityDetector
        ref={detectorRef}
        onEnter={onExit}
        onNearDoor={setIsNear}
        detectionDistance={2.5}
      />

      {/* Door Frame */}
      <mesh position={[0, 0, -0.1]}>
        <boxGeometry args={[2.2, 3.2, 0.2]} />
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.5}
          roughness={0.6}
        />
      </mesh>

      {/* Exit Door - Red color */}
      <mesh
        onClick={(e) => {
          e.stopPropagation()
          if (isNear) {
            onExit()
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
          color="#ef4444"
          emissive="#dc2626"
          emissiveIntensity={isNear ? 0.8 : 0.4}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Exit Text - Above door */}
      <Text
        position={[0, 2.2, 0.1]}
        fontSize={0.25}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        EXIT
      </Text>

      {/* Enter Text - Show when near door */}
      {isNear && (
        <Text
          position={[0, 1.5, 0.2]}
          fontSize={0.18}
          color="#10b981"
          anchorX="center"
          anchorY="middle"
        >
          Press Enter or Click to Exit
        </Text>
      )}

      {/* Glow indicator when near */}
      {isNear && (
        <mesh position={[0, 0.8, 0.3]}>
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

