'use client'

import { useMemo } from 'react'
import * as THREE from 'three'

interface StaircaseTowerProps {
  totalFloors: number
  floorHeight: number
  currentFloor: number
}

export default function StaircaseTower({
  totalFloors,
  floorHeight,
  currentFloor,
}: StaircaseTowerProps) {
  const towerHeight = totalFloors * floorHeight
  const towerWidth = 7.2 // X axis
  const towerDepth = 9.0 // Z axis
  const towerCenterX = 2.8
  const towerCenterZ = -2.1

  // Windows per floor
  const floorLevels = useMemo(() => {
    return Array.from({ length: totalFloors }).map((_, i) => i * floorHeight)
  }, [totalFloors, floorHeight])

  return (
    <group position={[towerCenterX, 0, towerCenterZ]}>
      {/* Corner Columns - Sleek Architectural Charcoal Steel */}
      {[
        [-towerWidth / 2, -towerDepth / 2],
        [towerWidth / 2, -towerDepth / 2],
        [towerWidth / 2, towerDepth / 2],
        [-towerWidth / 2, towerDepth / 2],
      ].map(([cx, cz], i) => (
        <mesh key={`col-${i}`} position={[cx, towerHeight / 2, cz]}>
          <boxGeometry args={[0.35, towerHeight, 0.35]} />
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Solid Back Wall (North: Z = -towerDepth / 2) with Large Panoramic Window */}
      {floorLevels.map((floorY, fIdx) => (
        <group key={`north-wall-${fIdx}`} position={[0, floorY + floorHeight / 2, -towerDepth / 2]}>
          {/* Wall Bottom Sills */}
          <mesh position={[0, -floorHeight / 2 + 0.5, 0]}>
            <boxGeometry args={[towerWidth, 1.0, 0.2]} />
            <meshStandardMaterial color="#334155" roughness={0.7} />
          </mesh>
          {/* Wall Top Header */}
          <mesh position={[0, floorHeight / 2 - 0.4, 0]}>
            <boxGeometry args={[towerWidth, 0.8, 0.2]} />
            <meshStandardMaterial color="#334155" roughness={0.7} />
          </mesh>
          {/* Window Glass looking at city */}
          <mesh position={[0, 0, 0]}>
            <planeGeometry args={[towerWidth - 0.8, floorHeight - 1.8]} />
            <meshPhysicalMaterial
              color="#93c5fd"
              transparent
              opacity={0.35}
              roughness={0.1}
              metalness={0.1}
              transmission={0.6}
              ior={1.5}
            />
          </mesh>
          {/* Window Frame Mullions */}
          <mesh position={[0, 0, 0.05]}>
            <boxGeometry args={[0.06, floorHeight - 1.8, 0.08]} />
            <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <boxGeometry args={[towerWidth - 0.8, 0.06, 0.08]} />
            <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* East Wall (Outer Facade: X = towerWidth / 2) - Panoramic Glass Curtain Wall */}
      {floorLevels.map((floorY, fIdx) => (
        <group
          key={`east-facade-${fIdx}`}
          position={[towerWidth / 2, floorY + floorHeight / 2, 0]}
          rotation={[0, -Math.PI / 2, 0]}
        >
          {/* Floor level concrete slab edge */}
          <mesh position={[0, -floorHeight / 2 + 0.15, 0]}>
            <boxGeometry args={[towerDepth, 0.3, 0.25]} />
            <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.5} />
          </mesh>
          {/* Glass panels */}
          <mesh position={[0, 0.2, 0]}>
            <planeGeometry args={[towerDepth - 0.8, floorHeight - 0.7]} />
            <meshPhysicalMaterial
              color="#bae6fd"
              transparent
              opacity={0.3}
              roughness={0.08}
              metalness={0.1}
              transmission={0.65}
              ior={1.5}
            />
          </mesh>
          {/* Mullion Grid */}
          {[-2, 0, 2].map((mx) => (
            <mesh key={`mull-${mx}`} position={[mx, 0.2, 0.04]}>
              <boxGeometry args={[0.08, floorHeight - 0.7, 0.06]} />
              <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}
          {/* Horizontal transom */}
          <mesh position={[0, 0.6, 0.04]}>
            <boxGeometry args={[towerDepth - 0.8, 0.08, 0.06]} />
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* South Wall (Z = towerDepth / 2) with Window */}
      {floorLevels.map((floorY, fIdx) => (
        <group key={`south-wall-${fIdx}`} position={[0, floorY + floorHeight / 2, towerDepth / 2]}>
          <mesh position={[0, -floorHeight / 2 + 0.5, 0]}>
            <boxGeometry args={[towerWidth, 1.0, 0.2]} />
            <meshStandardMaterial color="#334155" roughness={0.7} />
          </mesh>
          <mesh position={[0, floorHeight / 2 - 0.4, 0]}>
            <boxGeometry args={[towerWidth, 0.8, 0.2]} />
            <meshStandardMaterial color="#334155" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <planeGeometry args={[towerWidth - 0.8, floorHeight - 1.8]} />
            <meshPhysicalMaterial
              color="#93c5fd"
              transparent
              opacity={0.35}
              roughness={0.1}
              metalness={0.1}
            />
          </mesh>
        </group>
      ))}

      {/* West Wall (Facing Main Building: X = -towerWidth / 2) */}
      {/* Leaves open the connection walkway at Z around 2.1 (which corresponds to z=0 in parent) */}
      {floorLevels.map((floorY, fIdx) => (
        <group
          key={`west-wall-${fIdx}`}
          position={[-towerWidth / 2, floorY + floorHeight / 2, 0]}
          rotation={[0, Math.PI / 2, 0]}
        >
          {/* Wall section North of walkway door (Z < 1) */}
          <mesh position={[-2.5, 0, 0]}>
            <boxGeometry args={[4.0, floorHeight, 0.2]} />
            <meshStandardMaterial color="#334155" roughness={0.7} />
          </mesh>
          {/* Wall header above walkway door */}
          <mesh position={[2.1, floorHeight / 2 - 0.5, 0]}>
            <boxGeometry args={[3.0, 1.0, 0.2]} />
            <meshStandardMaterial color="#334155" roughness={0.7} />
          </mesh>
          {/* Wall section South of walkway door */}
          <mesh position={[4.0, 0, 0]}>
            <boxGeometry args={[1.0, floorHeight, 0.2]} />
            <meshStandardMaterial color="#334155" roughness={0.7} />
          </mesh>
        </group>
      ))}

      {/* Roof Skylight at top of Staircase Tower */}
      <group position={[0, towerHeight, 0]}>
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[towerWidth, 0.2, towerDepth]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Glass Skylight Center */}
        <mesh position={[0, 0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[towerWidth * 0.7, towerDepth * 0.7]} />
          <meshPhysicalMaterial
            color="#67e8f9"
            transparent
            opacity={0.5}
            roughness={0.05}
            metalness={0.1}
          />
        </mesh>
      </group>

      {/* Interior Staircase Ambient Warm Sconces per landing */}
      {floorLevels.map((floorY, fIdx) => (
        <group key={`sconce-${fIdx}`} position={[1.5, floorY + 2.4, 0]}>
          <pointLight
            color="#ffedd5"
            intensity={fIdx === currentFloor ? 0.7 : 0.25}
            distance={8}
            decay={2}
          />
          {/* Wall Sconce Fixture */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.15, 0.35, 0.1]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f59e0b"
              emissiveIntensity={0.6}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}
