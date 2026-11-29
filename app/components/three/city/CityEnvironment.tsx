'use client'

import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

interface BuildingInfo {
  id: string
  x: number
  z: number
  width: number
  depth: number
  height: number
  color: string
  isPark: boolean
}

interface Pedestrian {
  id: number
  x: number
  z: number
  dirX: number
  dirZ: number
  speed: number
  color: string
}

const CHUNK_SIZE = 80
const VIEW_DISTANCE = 2 // 5x5 chunks around player

export default function CityEnvironment() {
  const { camera } = useThree()
  const pedestriansRef = useRef<THREE.Group>(null)

  // Track player chunk to dynamically generate procedural city chunks on the fly
  const [playerChunk, setPlayerChunk] = useState({ cx: 0, cz: 0 })

  useFrame(() => {
    const pcx = Math.floor((camera.position.x + CHUNK_SIZE / 2) / CHUNK_SIZE)
    const pcz = Math.floor((camera.position.z + CHUNK_SIZE / 2) / CHUNK_SIZE)
    if (pcx !== playerChunk.cx || pcz !== playerChunk.cz) {
      setPlayerChunk({ cx: pcx, cz: pcz })
    }
  })

  // Procedural generation of city chunks around player
  const cityChunks = useMemo(() => {
    const chunks: Map<string, { buildings: BuildingInfo[]; pedestrians: Pedestrian[] }> = new Map()

    const buildingPalette = ['#1e293b', '#0f172a', '#18181b', '#111827', '#1e1b4b', '#172554']
    const pedestrianColors = ['#38bdf8', '#f43f5e', '#10b981', '#fbbf24', '#a855f7']

    for (let dx = -VIEW_DISTANCE; dx <= VIEW_DISTANCE; dx++) {
      for (let dz = -VIEW_DISTANCE; dz <= VIEW_DISTANCE; dz++) {
        const cx = playerChunk.cx + dx
        const cz = playerChunk.cz + dz
        const key = `${cx},${cz}`

        // Skip chunks overlapping central portfolio house
        if (Math.abs(cx) <= 1 && Math.abs(cz) <= 1 && (cx !== 0 || cz !== 0)) {
          continue
        }

        const chunkBuildings: BuildingInfo[] = []
        const chunkPeds: Pedestrian[] = []

        // Deterministic pseudo-random based on chunk coordinates
        let seed = Math.abs(cx * 73856093 ^ cz * 19349663)
        const rnd = () => {
          seed = (seed * 9301 + 49297) % 233280
          return seed / 233280
        }

        const isParkChunk = (Math.abs(cx + cz) % 5 === 0)

        if (isParkChunk) {
          // Park chunk with trees and benches
          chunkBuildings.push({
            id: `park-${cx}-${cz}`,
            x: cx * CHUNK_SIZE,
            z: cz * CHUNK_SIZE,
            width: CHUNK_SIZE - 4,
            depth: CHUNK_SIZE - 4,
            height: 0.1,
            color: '#064e3b',
            isPark: true,
          })
        } else {
          // Standard City Block with Office Towers
          const gridCount = 2
          const spacing = CHUNK_SIZE / gridCount

          for (let gx = 0; gx < gridCount; gx++) {
            for (let gz = 0; gz < gridCount; gz++) {
              const offsetX = (gx - 0.55) * (spacing * 0.8)
              const offsetZ = (gz - 0.55) * (spacing * 0.8)
              const x = cx * CHUNK_SIZE + offsetX
              const z = cz * CHUNK_SIZE + offsetZ

              const width = 16 + rnd() * 14
              const depth = 16 + rnd() * 14
              const height = 40 + rnd() * 90
              const color = buildingPalette[Math.floor(rnd() * buildingPalette.length)]

              chunkBuildings.push({
                id: `b-${cx}-${cz}-${gx}-${gz}`,
                x,
                z,
                width,
                depth,
                height,
                color,
                isPark: false,
              })
            }
          }

          // Generate Pedestrians / NPCs patrolling sidewalks in this chunk
          for (let p = 0; p < 3; p++) {
            const px = cx * CHUNK_SIZE + (rnd() - 0.5) * (CHUNK_SIZE - 20)
            const pz = cz * CHUNK_SIZE + (rnd() - 0.5) * (CHUNK_SIZE - 20)
            const angle = rnd() * Math.PI * 2
            chunkPeds.push({
              id: Math.abs(Math.floor(rnd() * 100000)),
              x: px,
              z: pz,
              dirX: Math.cos(angle),
              dirZ: Math.sin(angle),
              speed: 1.5 + rnd() * 1.5,
              color: pedestrianColors[Math.floor(rnd() * pedestrianColors.length)],
            })
          }
        }

        chunks.set(key, { buildings: chunkBuildings, pedestrians: chunkPeds })
      }
    }

    return chunks
  }, [playerChunk])

  // Flatten all visible chunk data
  const allBuildings = useMemo(() => {
    const list: BuildingInfo[] = []
    cityChunks.forEach((data) => list.push(...data.buildings))
    return list
  }, [cityChunks])

  const allPedestrians = useMemo(() => {
    const list: Pedestrian[] = []
    cityChunks.forEach((data) => list.push(...data.pedestrians))
    return list
  }, [cityChunks])

  // Animate NPCs walking along sidewalks
  useFrame((_, delta) => {
    if (pedestriansRef.current) {
      pedestriansRef.current.children.forEach((pedGroup, idx) => {
        const ped = allPedestrians[idx]
        if (ped) {
          pedGroup.position.x += ped.dirX * ped.speed * delta
          pedGroup.position.z += ped.dirZ * ped.speed * delta

          // Bounce back if too far from chunk center
          const maxDist = CHUNK_SIZE * VIEW_DISTANCE
          if (Math.abs(pedGroup.position.x - camera.position.x) > maxDist || Math.abs(pedGroup.position.z - camera.position.z) > maxDist) {
            pedGroup.position.x = camera.position.x + (Math.random() - 0.5) * 100
            pedGroup.position.z = camera.position.z + (Math.random() - 0.5) * 100
          }
        }
      })
    }
  })

  return (
    <group>
      {/* Horizon Fog */}
      <fogExp2 attach="fog" args={['#090d16', 0.0035]} />

      {/* Ground City Asphalt Grid */}
      <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[800, 800]} />
        <meshBasicMaterial color="#0b0f17" />
      </mesh>

      {/* Dynamic Procedural City Chunks (Buildings & Parks) */}
      {allBuildings.map((b) =>
        b.isPark ? (
          <group key={b.id} position={[b.x, 0, b.z]}>
            {/* Park Lawn */}
            <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[b.width, b.depth]} />
              <meshBasicMaterial color="#064e3b" />
            </mesh>
            {/* Park Trees (Procedural low-poly tree clusters) */}
            {[-20, 0, 20].map((tx, ti) =>
              [-20, 0, 20].map((tz, tj) => (
                <group key={`tree-${ti}-${tj}`} position={[tx + (ti - 1) * 5, 0, tz + (tj - 1) * 5]}>
                  {/* Trunk */}
                  <mesh position={[0, 1.5, 0]}>
                    <cylinderGeometry args={[0.3, 0.4, 3, 6]} />
                    <meshBasicMaterial color="#451a03" />
                  </mesh>
                  {/* Foliage */}
                  <mesh position={[0, 3.5, 0]}>
                    <coneGeometry args={[1.8, 3, 6]} />
                    <meshBasicMaterial color="#15803d" />
                  </mesh>
                </group>
              ))
            )}
            {/* Park Bench */}
            <group position={[0, 0, 0]}>
              <mesh position={[0, 0.4, 0]}>
                <boxGeometry args={[2.5, 0.1, 0.8]} />
                <meshBasicMaterial color="#78350f" />
              </mesh>
              <mesh position={[-1.1, 0.2, 0]}>
                <boxGeometry args={[0.1, 0.4, 0.8]} />
                <meshBasicMaterial color="#334155" />
              </mesh>
              <mesh position={[1.1, 0.2, 0]}>
                <boxGeometry args={[0.1, 0.4, 0.8]} />
                <meshBasicMaterial color="#334155" />
              </mesh>
            </group>
          </group>
        ) : (
          <mesh key={b.id} position={[b.x, b.height / 2, b.z]}>
            <boxGeometry args={[b.width, b.height, b.depth]} />
            <meshBasicMaterial color={b.color} />
          </mesh>
        )
      )}

      {/* Walking Pedestrians / NPCs in City Streets */}
      <group ref={pedestriansRef}>
        {allPedestrians.map((ped) => (
          <group key={ped.id} position={[ped.x, 0, ped.z]}>
            {/* Pedestrian Body / Torso */}
            <mesh position={[0, 0.9, 0]}>
              <cylinderGeometry args={[0.25, 0.2, 1.1, 8]} />
              <meshBasicMaterial color={ped.color} />
            </mesh>
            {/* Pedestrian Head */}
            <mesh position={[0, 1.6, 0]}>
              <sphereGeometry args={[0.18, 8, 8]} />
              <meshBasicMaterial color="#fcd34d" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}
