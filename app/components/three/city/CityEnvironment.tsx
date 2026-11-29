'use client'

import React, { useMemo, useRef, useState, memo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const CHUNK_SIZE = 70
const VIEW_DISTANCE = 1

interface CityBlock {
  x: number
  z: number
  width: number
  depth: number
  height: number
  colorIndex: number
  isPark: boolean
  hasLights: boolean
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

function CityEnvironmentComponent() {
  const { camera } = useThree()
  const [playerChunk, setPlayerChunk] = useState({ cx: 0, cz: 0 })
  const pedestriansRef = useRef<THREE.Group>(null)

  useFrame(() => {
    const pcx = Math.floor((camera.position.x + CHUNK_SIZE / 2) / CHUNK_SIZE)
    const pcz = Math.floor((camera.position.z + CHUNK_SIZE / 2) / CHUNK_SIZE)
    if (pcx !== playerChunk.cx || pcz !== playerChunk.cz) {
      setPlayerChunk({ cx: pcx, cz: pcz })
    }
  })

  const cityData = useMemo(() => {
    const blocks: CityBlock[] = []
    const peds: Pedestrian[] = []
    const pedestrianColors = ['#38bdf8', '#f43f5e', '#10b981', '#fbbf24', '#a855f7']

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
            hasLights: false,
          })
        } else {
          for (let gx = 0; gx < 2; gx++) {
            for (let gz = 0; gz < 2; gz++) {
              const x = cx * CHUNK_SIZE + (gx - 0.5) * 32
              const z = cz * CHUNK_SIZE + (gz - 0.5) * 32
              blocks.push({
                x,
                z,
                width: 14 + rnd() * 12,
                depth: 14 + rnd() * 12,
                height: 40 + rnd() * 80,
                colorIndex: Math.floor(rnd() * 5),
                isPark: false,
                hasLights: rnd() > 0.3,
              })
            }
          }

          for (let p = 0; p < 3; p++) {
            const angle = rnd() * Math.PI * 2
            peds.push({
              id: Math.floor(rnd() * 1000000),
              x: cx * CHUNK_SIZE + (rnd() - 0.5) * 55,
              z: cz * CHUNK_SIZE + (rnd() - 0.5) * 55,
              dirX: Math.cos(angle),
              dirZ: Math.sin(angle),
              speed: 1.4 + rnd() * 1.2,
              color: pedestrianColors[Math.floor(rnd() * pedestrianColors.length)],
            })
          }
        }
      }
    }

    return { blocks, peds }
  }, [playerChunk])

  useFrame((state, delta) => {
    if (pedestriansRef.current) {
      pedestriansRef.current.children.forEach((group, i) => {
        const ped = cityData.peds[i]
        if (ped) {
          group.position.x += ped.dirX * ped.speed * delta
          group.position.z += ped.dirZ * ped.speed * delta

          const bodyMesh = group.children[0]
          if (bodyMesh) {
            bodyMesh.position.y = 0.8 + Math.sin(state.clock.elapsedTime * 10 + i) * 0.08
          }

          if (Math.abs(group.position.x - camera.position.x) > 130 || Math.abs(group.position.z - camera.position.z) > 130) {
            group.position.x = camera.position.x + (Math.random() - 0.5) * 90
            group.position.z = camera.position.z + (Math.random() - 0.5) * 90
          }
        }
      })
    }
  })

  const palette = ['#1e293b', '#0f172a', '#18181b', '#111827', '#1e1b4b']

  return (
    <group>
      <fogExp2 attach="fog" args={['#090d16', 0.003]} />

      <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[700, 700]} />
        <meshBasicMaterial color="#0b0f17" />
      </mesh>

      {[-50, 0, 50].map((roadX, ri) =>
        [-50, 0, 50].map((roadZ, rj) => (
          <group key={`lamp-post-${ri}-${rj}`} position={[roadX + 22, 0, roadZ + 22]}>
            <mesh position={[0, 3, 0]}>
              <cylinderGeometry args={[0.08, 0.1, 6, 6]} />
              <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0, 6, 0]}>
              <sphereGeometry args={[0.25, 8, 8]} />
              <meshBasicMaterial color="#fef08a" />
            </mesh>
            <pointLight position={[0, 5.8, 0]} color="#fef08a" intensity={0.4} distance={15} decay={2} />
          </group>
        ))
      )}

      {cityData.blocks.map((b, idx) =>
        b.isPark ? (
          <group key={`park-${idx}`} position={[b.x, 0, b.z]}>
            <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[b.width, b.depth]} />
              <meshBasicMaterial color="#064e3b" />
            </mesh>
            {[-18, 0, 18].map((tx, ti) =>
              [-18, 0, 18].map((tz, tj) => (
                <group key={`ptree-${ti}-${tj}`} position={[tx, 0, tz]}>
                  <mesh position={[0, 1.2, 0]}>
                    <cylinderGeometry args={[0.2, 0.25, 2.4, 6]} />
                    <meshBasicMaterial color="#451a03" />
                  </mesh>
                  <mesh position={[0, 2.8, 0]}>
                    <coneGeometry args={[1.5, 2.5, 6]} />
                    <meshBasicMaterial color="#166534" />
                  </mesh>
                </group>
              ))
            )}
          </group>
        ) : (
          <group key={`bldg-${idx}`} position={[b.x, b.height / 2, b.z]}>
            <mesh>
              <boxGeometry args={[b.width, b.height, b.depth]} />
              <meshStandardMaterial color={palette[b.colorIndex]} roughness={0.3} metalness={0.5} />
            </mesh>
            {b.hasLights && (
              <mesh position={[0, 0, b.depth / 2 + 0.05]}>
                <planeGeometry args={[b.width * 0.8, b.height * 0.7]} />
                <meshBasicMaterial color="#fef08a" transparent opacity={0.35} />
              </mesh>
            )}
            <mesh position={[0, b.height / 2 + 2, 0]}>
              <cylinderGeometry args={[0.1, 0.3, 4, 6]} />
              <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.1} />
            </mesh>
          </group>
        )
      )}

      <group ref={pedestriansRef}>
        {cityData.peds.map((ped) => (
          <group key={ped.id} position={[ped.x, 0, ped.z]}>
            <mesh position={[0, 0.8, 0]}>
              <cylinderGeometry args={[0.22, 0.18, 1.0, 8]} />
              <meshStandardMaterial color={ped.color} roughness={0.7} />
            </mesh>
            <mesh position={[0, 1.45, 0]}>
              <sphereGeometry args={[0.16, 8, 8]} />
              <meshStandardMaterial color="#fcd34d" roughness={0.5} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}

const CityEnvironment = memo(CityEnvironmentComponent)
export default CityEnvironment
