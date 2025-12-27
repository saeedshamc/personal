'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

interface Section {
  id: string
  name: string
  color: string
}

interface SectionDoorProps {
  section: Section
  position: [number, number, number]
  rotation?: [number, number, number]
  isLeft: boolean
  onClick: () => void
}

export default function SectionDoor({
  section,
  position,
  rotation = [0, 0, 0],
  isLeft,
  onClick,
}: SectionDoorProps) {
  const doorRef = useRef<THREE.Mesh>(null)
  const doorGroupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const doorRotationRef = useRef(0)

  useFrame(() => {
    if (doorRef.current && doorGroupRef.current) {
      // Door opening animation when hovered
      const targetRotation = hovered ? (isLeft ? -Math.PI / 3 : Math.PI / 3) : 0
      doorRotationRef.current = THREE.MathUtils.lerp(
        doorRotationRef.current,
        targetRotation,
        0.15
      )

      // Rotate door around its edge (hinge on the side)
      const hingeOffset = isLeft ? -2 : 2
      const doorX = hingeOffset * (1 - Math.cos(doorRotationRef.current))
      const doorZ = hingeOffset * Math.sin(doorRotationRef.current)

      // Apply rotation and position to the group
      doorGroupRef.current.position.x = doorX
      doorGroupRef.current.position.z = doorZ
      doorGroupRef.current.rotation.y = doorRotationRef.current

      // Scale effect
      const scale = hovered ? 1.05 : 1
      doorGroupRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1)
    }
  })

  return (
    <group position={position} rotation={rotation}>
      {/* Door Frame - Embedded in wall */}
      <mesh position={[0, 0, -0.1]}>
        <boxGeometry args={[4.5, 4.5, 0.2]} />
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.5}
          roughness={0.6}
        />
      </mesh>

      {/* Section Name Sign - Above door */}
      <Text
        position={[0, 3.5, 0.1]}
        rotation={[0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0]}
        fontSize={0.8}
        color={section.color}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
        fontWeight="bold"
      >
        {section.name}
      </Text>

      {/* Door Group - Moves with door opening */}
      <group ref={doorGroupRef}>
        {/* Door - Large door */}
        <mesh
          ref={doorRef}
          onPointerOver={() => {
            setHovered(true)
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            setHovered(false)
            document.body.style.cursor = 'default'
          }}
          onClick={onClick}
        >
          <boxGeometry args={[4, 4, 0.15]} />
          <meshStandardMaterial
            color={section.color}
            emissive={section.color}
            emissiveIntensity={hovered ? 0.8 : 0.3}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Door Handle */}
        <mesh
          position={[isLeft ? -1.5 : 1.5, 0, 0.08]}
        >
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f59e0b"
            emissiveIntensity={hovered ? 0.8 : 0.5}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Enter Text - Above door */}
        {hovered && (
          <Text
            position={[0, 2.5, 0.2]}
            fontSize={0.2}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            Click to Enter
          </Text>
        )}

        {/* Glow effect when hovered */}
        {hovered && (
          <mesh position={[0, 0, 0.3]}>
            <boxGeometry args={[4.2, 4.2, 0.1]} />
            <meshStandardMaterial
              color={section.color}
              emissive={section.color}
              emissiveIntensity={0.5}
              transparent
              opacity={0.3}
            />
          </mesh>
        )}
      </group>
    </group>
  )
}

