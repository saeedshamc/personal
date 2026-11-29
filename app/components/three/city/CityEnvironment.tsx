'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface BuildingData {
  x: number
  z: number
  width: number
  depth: number
  height: number
  color: string
  windowColor: string
  hasAntenna: boolean
  hasHelipad: boolean
  roofHeight: number
}

export default function CityEnvironment() {
  const carsRef = useRef<THREE.Group>(null)

  // Generate procedural skyline buildings around the building
  const buildings = useMemo<BuildingData[]>(() => {
    const list: BuildingData[] = []
    const buildingPalette = [
      '#1e293b', // slate
      '#0f172a', // midnight
      '#18181b', // dark zinc
      '#111827', // dark gray
      '#1e1b4b', // deep indigo
      '#022c22', // deep emerald glass
      '#172554', // deep blue
    ]
    const windowColors = ['#fef08a', '#93c5fd', '#67e8f9', '#ffffff', '#fed7aa']

    // We keep a clear zone around our house: [-25 to 35 on X, -25 to 25 on Z]
    const houseBounds = { minX: -26, maxX: 36, minZ: -26, maxZ: 26 }

    const rings = [
      { radius: 65, count: 20, minH: 35, maxH: 70 },
      { radius: 105, count: 28, minH: 50, maxH: 110 },
      { radius: 155, count: 36, minH: 70, maxH: 150 },
      { radius: 210, count: 42, minH: 90, maxH: 180 },
    ]

    let seed = 12345
    const pseudoRandom = () => {
      seed = (seed * 9301 + 49297) % 233280
      return seed / 233280
    }

    rings.forEach((ring) => {
      for (let i = 0; i < ring.count; i++) {
        const angle = (i / ring.count) * Math.PI * 2 + pseudoRandom() * 0.2
        const dist = ring.radius + (pseudoRandom() - 0.5) * 20
        const x = Math.cos(angle) * dist
        const z = Math.sin(angle) * dist

        // Skip if too close to main building
        if (x >= houseBounds.minX && x <= houseBounds.maxX && z >= houseBounds.minZ && z <= houseBounds.maxZ) {
          continue
        }

        const width = 12 + pseudoRandom() * 16
        const depth = 12 + pseudoRandom() * 16
        const height = ring.minH + pseudoRandom() * (ring.maxH - ring.minH)
        const color = buildingPalette[Math.floor(pseudoRandom() * buildingPalette.length)]
        const windowColor = windowColors[Math.floor(pseudoRandom() * windowColors.length)]
        const hasAntenna = pseudoRandom() > 0.4
        const hasHelipad = !hasAntenna && pseudoRandom() > 0.5
        const roofHeight = 1 + pseudoRandom() * 3

        list.push({
          x,
          z,
          width,
          depth,
          height,
          color,
          windowColor,
          hasAntenna,
          hasHelipad,
          roofHeight,
        })
      }
    })

    return list
  }, [])

  // Animate traffic light trails
  useFrame((_, delta) => {
    if (carsRef.current) {
      carsRef.current.children.forEach((car) => {
        car.position.z += car.userData.speed * delta
        if (car.position.z > 220) car.position.z = -220
        if (car.position.z < -220) car.position.z = 220
      })
    }
  })

  // Traffic vehicles on distant avenues
  const trafficVehicles = useMemo(() => {
    const cars = []
    const lanes = [-55, -45, 55, 65, -95, 95]
    for (let i = 0; i < 40; i++) {
      const laneX = lanes[i % lanes.length]
      const dir = laneX > 0 ? 1 : -1
      const z = -200 + (i * 12) + (Math.random() * 8)
      const isRed = Math.random() > 0.5
      cars.push({
        x: laneX,
        z,
        speed: (25 + Math.random() * 20) * dir,
        color: isRed ? '#ef4444' : '#fef08a',
        width: 1.6,
        length: 3.5,
      })
    }
    return cars
  }, [])

  return (
    <group>
      {/* Horizon Fog matching twilight sky */}
      <fogExp2 attach="fog" args={['#090d16', 0.005]} />

      {/* Atmospheric Star Skybox / Distant Stars */}
      <group>
        {Array.from({ length: 120 }).map((_, i) => {
          const theta = Math.random() * Math.PI * 2
          const phi = Math.acos(Math.random() * 0.8 + 0.2)
          const radius = 300
          const x = radius * Math.sin(phi) * Math.cos(theta)
          const y = radius * Math.cos(phi) + 20
          const z = radius * Math.sin(phi) * Math.sin(theta)
          const size = 0.5 + Math.random() * 0.8
          return (
            <mesh key={i} position={[x, y, z]}>
              <sphereGeometry args={[size, 4, 4]} />
              <meshBasicMaterial color="#e0f2fe" transparent opacity={0.65} />
            </mesh>
          )
        })}
      </group>

      {/* Ground City Floor - Asphalt / Road Grid */}
      <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[600, 600]} />
        <meshStandardMaterial
          color="#0b0f17"
          roughness={0.95}
          metalness={0.1}
        />
      </mesh>

      {/* City Road Markings / Street Grids */}
      {[-50, 60, -90, 100].map((roadX, idx) => (
        <group key={`road-${idx}`}>
          {/* Road Strip */}
          <mesh position={[roadX, -0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[14, 500]} />
            <meshStandardMaterial color="#141a24" roughness={0.8} />
          </mesh>
          {/* Center Line */}
          <mesh position={[roadX, -0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.3, 500]} />
            <meshBasicMaterial color="#334155" />
          </mesh>
        </group>
      ))}

      {/* Traffic Cars */}
      <group ref={carsRef}>
        {trafficVehicles.map((car, idx) => (
          <group
            key={`car-${idx}`}
            position={[car.x, 0.4, car.z]}
            userData={{ speed: car.speed }}
          >
            <mesh>
              <boxGeometry args={[car.width, 0.8, car.length]} />
              <meshBasicMaterial color="#1e293b" />
            </mesh>
            {/* Headlights / Taillights */}
            <mesh position={[0, 0, car.speed > 0 ? car.length / 2 : -car.length / 2]}>
              <boxGeometry args={[car.width * 0.8, 0.25, 0.1]} />
              <meshBasicMaterial color={car.color} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Streetlights */}
      {[-45, 55, -95, 95].map((stX, sIdx) =>
        Array.from({ length: 12 }).map((_, lIdx) => {
          const stZ = -220 + lIdx * 40
          return (
            <group key={`sl-${sIdx}-${lIdx}`} position={[stX, 0, stZ]}>
              {/* Pole */}
              <mesh position={[0, 4, 0]}>
                <cylinderGeometry args={[0.1, 0.14, 8, 8]} />
                <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
              </mesh>
              {/* Lamp Head */}
              <mesh position={[0, 8, 0]}>
                <boxGeometry args={[0.6, 0.2, 0.6]} />
                <meshBasicMaterial color="#fef08a" />
              </mesh>
              {/* Light glow point */}
              <pointLight
                position={[0, 7.8, 0]}
                color="#fef08a"
                intensity={0.6}
                distance={24}
                decay={2}
              />
            </group>
          )
        })
      )}

      {/* Office Towers & Skyscrapers */}
      {buildings.map((b, i) => (
        <group key={`bldg-${i}`} position={[b.x, b.height / 2, b.z]}>
          {/* Main Tower Body */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[b.width, b.height, b.depth]} />
            <meshStandardMaterial
              color={b.color}
              metalness={0.65}
              roughness={0.25}
            />
          </mesh>

          {/* Lit Window Matrix on 4 Facades */}
          <TowerWindows
            width={b.width}
            height={b.height}
            depth={b.depth}
            windowColor={b.windowColor}
          />

          {/* Architectural Crown / Rooftop Structure */}
          <mesh position={[0, b.height / 2 + b.roofHeight / 2, 0]}>
            <boxGeometry args={[b.width * 0.75, b.roofHeight, b.depth * 0.75]} />
            <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.3} />
          </mesh>

          {/* Red Warning Beacon on top of high towers */}
          {b.height > 80 && (
            <mesh position={[0, b.height / 2 + b.roofHeight + (b.hasAntenna ? 8 : 1), 0]}>
              <sphereGeometry args={[0.5, 8, 8]} />
              <meshBasicMaterial color="#ef4444" />
            </mesh>
          )}

          {/* Rooftop Antenna Spire */}
          {b.hasAntenna && (
            <group position={[0, b.height / 2 + b.roofHeight, 0]}>
              <mesh position={[0, 4, 0]}>
                <cylinderGeometry args={[0.08, 0.35, 8, 8]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
              </mesh>
            </group>
          )}

          {/* Rooftop Helipad */}
          {b.hasHelipad && (
            <group position={[0, b.height / 2 + b.roofHeight + 0.05, 0]}>
              <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[b.width * 0.2, b.width * 0.28, 16]} />
                <meshBasicMaterial color="#e2e8f0" />
              </mesh>
            </group>
          )}
        </group>
      ))}

      {/* City Skyline Ambient Lighting */}
      <hemisphereLight args={['#1e293b', '#05070a', 0.6]} />
      <directionalLight
        position={[-80, 120, -50]}
        intensity={0.8}
        color="#38bdf8"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
    </group>
  )
}

// Procedural Window Grid on Skyscrapers
function TowerWindows({
  width,
  height,
  depth,
  windowColor,
}: {
  width: number
  height: number
  depth: number
  windowColor: string
}) {
  const windowPlates = useMemo(() => {
    // Generate horizontal glowing floor bands / window strips
    const bands = []
    const floorHeight = 3.5
    const totalFloors = Math.floor(height / floorHeight)
    const margin = 0.8

    for (let f = 1; f < totalFloors - 1; f++) {
      // Chance of floor being lit
      if ((f * 7 + Math.floor(width)) % 3 !== 0) {
        const y = -height / 2 + f * floorHeight + 1.2
        bands.push(y)
      }
    }
    return bands
  }, [width, height])

  return (
    <group>
      {/* Front & Back Window Bands */}
      {windowPlates.map((y, idx) => (
        <group key={`band-${idx}`}>
          {/* Front */}
          <mesh position={[0, y, depth / 2 + 0.02]}>
            <planeGeometry args={[width * 0.85, 1.2]} />
            <meshBasicMaterial color={windowColor} transparent opacity={0.65} />
          </mesh>
          {/* Back */}
          <mesh position={[0, y, -depth / 2 - 0.02]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[width * 0.85, 1.2]} />
            <meshBasicMaterial color={windowColor} transparent opacity={0.65} />
          </mesh>
          {/* Left */}
          <mesh position={[-width / 2 - 0.02, y, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[depth * 0.85, 1.2]} />
            <meshBasicMaterial color={windowColor} transparent opacity={0.65} />
          </mesh>
          {/* Right */}
          <mesh position={[width / 2 + 0.02, y, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[depth * 0.85, 1.2]} />
            <meshBasicMaterial color={windowColor} transparent opacity={0.65} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
