'use client'

import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const CHUNK_SIZE = 70
const VIEW_DISTANCE = 1 // 3x3 chunks around player for max FPS

interface CityBlock {
  x: number
  z: number
  width: number
  depth: number
  height: number
  colorIndex: number
  isPark: boolean
}

export default function CityEnvironment() {
  const { camera } = useThree()
  const [playerChunk, setPlayerChunk] = useState({ cx: 0, cz: 0 })
  const pedestriansRef = useRef<THREE.Group>(null)

  // Track player chunk
  useFrame(() => {
    const pcx = Math.floor((camera.position.x + CHUNK_SIZE / 2) / CHUNK_SIZE)
    const pcz = Math.floor((camera.position.z + CHUNK_SIZE / 2) / CHUNK_SIZE)
    if (pcx !== playerChunk.cx || pcz !== playerChunk.cz) {
      setPlayerChunk({ cx: pcx, cz: pcz })
    }
  })

  // Generate lightweight city blocks per chunk
  const cityData = useMemo(() => {
    const blocks: CityBlock[] = []
    const peds: { id: number; x: number; z: number; dirX: number; dirZ: number; speed: number; color: string }[] = []

    const pedestrianColors = ['#38bdf8', '#f43f5e', '#10b981', '#fbbf24']

    for (let dx = -VIEW_DISTANCE; dx <= VIEW_DISTANCE; dx++) {
      for (let dz = -VIEW_DISTANCE; dz <= VIEW_DISTANCE; dz++) {
        const cx = playerChunk.cx + dx
        const cz = playerChunk.cz + dz

        if (Math.abs(cx) <= 1 && Math.abs(cz) <= 1) continue

        let seed = Math.abs(cx * 73856093 ^ cz * 19349663)
        const rnd = () => {
          seed = (seed * 9301 + 49297) % 233280
          return seed / 233280
        }

        const isPark = (Math.abs(cx + cz) % 4 === 0)

        if (isPark) {
          blocks.push({
            x: cx * CHUNK_SIZE,
            z: cz * CHUNK_SIZE,
            width: CHUNK_SIZE - 4,
            depth: CHUNK_SIZE - 4,
            height: 0.1,
            colorIndex: 0,
            isPark: true,
          })
        } else {
          for (let gx = 0; gx < 2; gx++) {
            for (let gz = 0; gz < 2; gz++) {
              const x = cx * CHUNK_SIZE + (gx - 0.5) * 30
              const z = cz * CHUNK_SIZE + (gz - 0.5) * 30
              blocks.push({
                x,
                z,
                width: 14 + rnd() * 12,
                depth: 14 + rnd() * 12,
                height: 35 + rnd() * 70,
                colorIndex: Math.floor(rnd() * 5),
                isPark: false,
              })
            }
          }

          // 2 Pedestrians per active chunk
          for (let p = 0; p < 2; p++) {
            const angle = rnd() * Math.PI * 2
            peds.push({
              id: Math.floor(rnd() * 1000000),
              x: cx * CHUNK_SIZE + (rnd() - 0.5) * 50,
              z: cz * CHUNK_SIZE + (rnd() - 0.5) * 50,
              dirX: Math.cos(angle),
              dirZ: Math.sin(angle),
              speed: 1.2 + rnd(),
              color: pedestrianColors[Math.floor(rnd() * pedestrianColors.length)],
            })
          }
        }
      }
    }

    return { blocks, peds }
  }, [playerChunk])

  // Animate pedestrians smoothly
  useFrame((_, delta) => {
    if (pedestriansRef.current) {
      pedestriansRef.current.children.forEach((group, i) => {
        const ped = cityData.peds[i]
        if (ped) {
          group.position.x += ped.dirX * ped.speed * delta
          group.position.z += ped.dirZ * ped.speed * delta
          if (Math.abs(group.position.x - camera.position.x) > 120 || Math.abs(group.position.z - camera.position.z) > 120) {
            group.position.x = camera.position.x + (Math.random() - 0.5) * 80
            group.position.z = camera.position.z + (Math.random() - 0.5) * 80
          }
        }
      })
    }
  })

  const palette = ['#1e293b', '#0f172a', '#18181b', '#111827', '#1e1b4b']

  return (
    <group>
      <fogExp2 attach="fog" args={['#090d16', 0.003]} />

      {/* Ground plane */}
      <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[600, 600]} />
        <meshBasicMaterial color="#0b0f17" />
      </mesh>

      {/* City Blocks & Parks */}
      {cityData.blocks.map((b, idx) =>
        b.isPark ? (
          <group key={`park-${idx}`} position={[b.x, 0, b.z]}>
            <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[b.width, b.depth]} />
              <meshBasicMaterial color="#064e3b" />
            </mesh>
          </group>
        ) : (
          <mesh key={`bldg-${idx}`} position={[b.x, b.height / 2, b.z]}>
            <boxGeometry args={[b.width, b.height, b.depth]} />
            <meshBasicMaterial color={palette[b.colorIndex]} />
          </mesh>
        )
      )}

      {/* Pedestrians */}
      <group ref={pedestriansRef}>
        {cityData.peds.map((ped) => (
          <group key={ped.id} position={[ped.x, 0, ped.z]}>
            <mesh position={[0, 0.8, 0]}>
              <cylinderGeometry args={[0.2, 0.18, 0.9, 6]} />
              <meshBasicMaterial color={ped.color} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}
