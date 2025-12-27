'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

interface RoomDoorProps {
  position: [number, number, number]
  rotation?: [number, number, number]
  color: string
  skillName: string
  roomNumber: number
  onEnter: () => void
  isHovered: boolean
  onHover: (hovered: boolean) => void
  isLeft?: boolean
}

export default function RoomDoor({
  position,
  rotation = [0, 0, 0],
  color,
  skillName,
  roomNumber,
  onEnter,
  isHovered,
  onHover,
  isLeft = false,
}: RoomDoorProps) {
  const doorRef = useRef<THREE.Mesh>(null)
  const doorGroupRef = useRef<THREE.Group>(null)
  const doorRotationRef = useRef(0)

  useFrame(() => {
    if (doorRef.current && doorGroupRef.current) {
      // Door opening animation when hovered
      const targetRotation = isHovered ? (isLeft ? -Math.PI / 2.5 : Math.PI / 2.5) : 0
      doorRotationRef.current = THREE.MathUtils.lerp(doorRotationRef.current, targetRotation, 0.15)
      
      // Rotate door around its edge (hinge on the side)
      const hingeOffset = isLeft ? -1 : 1
      const doorX = hingeOffset * (1 - Math.cos(doorRotationRef.current))
      const doorZ = hingeOffset * Math.sin(doorRotationRef.current)
      
      doorRef.current.position.x = doorX
      doorRef.current.position.z = doorZ
      doorRef.current.rotation.y = doorRotationRef.current

      // Move the entire door group (including room number) with the door
      doorGroupRef.current.position.x = doorX
      doorGroupRef.current.position.z = doorZ
      doorGroupRef.current.rotation.y = doorRotationRef.current

      // Scale effect
      const scale = isHovered ? 1.05 : 1
      doorRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1)
      doorGroupRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1)
    }
  })

  return (
    <group position={position} rotation={rotation}>
      {/* Door Frame - Embedded in wall (doesn't move) */}
      <mesh position={[0, 0, -0.1]}>
        <boxGeometry args={[2.2, 3.2, 0.2]} />
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.5}
          roughness={0.6}
        />
      </mesh>

      {/* Door Group - Moves with door opening */}
      <group ref={doorGroupRef}>
        {/* Door - Colored based on category, opens on hover */}
        <mesh
          ref={doorRef}
          onPointerOver={() => onHover(true)}
          onPointerOut={() => onHover(false)}
          onClick={onEnter}
          cursor="pointer"
        >
          <boxGeometry args={[2, 3, 0.15]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={isHovered ? 0.8 : 0.3}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Room Number - Attached to door, moves with it, flush with door surface */}
        {/* Door thickness is 0.15, center at 0, so surface is at 0.075 */}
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
            emissiveIntensity={isHovered ? 0.8 : 0.5}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Enter Text - Above door */}
        {isHovered && (
          <Text
            position={[0, 2, 0.2]}
            fontSize={0.15}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            Click to Enter
          </Text>
        )}

        {/* Opening indicator */}
        {isHovered && (
          <mesh position={[0, 1.5, 0.3]}>
            <boxGeometry args={[0.1, 0.1, 0.1]} />
            <meshStandardMaterial
              color="#10b981"
              emissive="#10b981"
              emissiveIntensity={1}
            />
          </mesh>
        )}
      </group>
    </group>
  )
}

