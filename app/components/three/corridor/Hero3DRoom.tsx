'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, Html } from '@react-three/drei'
import * as THREE from 'three'

export default function Hero3DRoom() {
  const groupRef = useRef<THREE.Group>(null)
  const particlesRef = useRef<THREE.InstancedMesh>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05
    }
  })

  // Create floating particles
  const particleCount = 50
  const particles = Array.from({ length: particleCount }).map((_, i) => ({
    position: [
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 20,
    ] as [number, number, number],
    speed: Math.random() * 0.5 + 0.2,
  }))

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Room Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive="#1e293b"
          emissiveIntensity={0.1}
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>

      {/* Room Walls */}
      <mesh rotation={[0, 0, 0]} position={[0, 3, -15]} receiveShadow>
        <planeGeometry args={[30, 10]} />
        <meshStandardMaterial
          color="#1a1a1f"
          emissive="#25252a"
          emissiveIntensity={0.05}
          metalness={0.2}
          roughness={0.8}
        />
      </mesh>

      {/* Main Title - Floating */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
        <Text
          position={[0, 3, -5]}
          fontSize={2.5}
          color="#3b82f6"
          anchorX="center"
          anchorY="middle"
          fontWeight="bold"
          outlineWidth={0.05}
          outlineColor="#1e40af"
        >
          Software Engineer
        </Text>
      </Float>

      {/* Subtitle */}
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.3}>
        <Text
          position={[0, 0.5, -5]}
          fontSize={0.8}
          color="#94a3b8"
          anchorX="center"
          anchorY="middle"
          maxWidth={15}
        >
          Highly motivated and hardworking software engineer passionate about
          building innovative solutions and continuous learning.
        </Text>
      </Float>

      {/* Action Buttons in 3D */}
      <group position={[0, -1.5, -5]}>
        <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
          {/* GitHub Button */}
          <group position={[-3, 0, 0]}>
            <mesh
              onClick={() => window.open('https://github.com/yourusername', '_blank')}
              onPointerOver={(e) => {
                e.stopPropagation()
                document.body.style.cursor = 'pointer'
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'default'
              }}
            >
              <boxGeometry args={[2.5, 0.8, 0.2]} />
              <meshStandardMaterial
                color="#3b82f6"
                emissive="#1e40af"
                emissiveIntensity={0.5}
                metalness={0.7}
                roughness={0.3}
              />
            </mesh>
            <Text
              position={[0, 0, 0.15]}
              fontSize={0.25}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
            >
              GitHub
            </Text>
          </group>

          {/* LinkedIn Button */}
          <group position={[0, 0, 0]}>
            <mesh
              onClick={() => window.open('https://linkedin.com/in/yourusername', '_blank')}
              onPointerOver={(e) => {
                e.stopPropagation()
                document.body.style.cursor = 'pointer'
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'default'
              }}
            >
              <boxGeometry args={[2.5, 0.8, 0.2]} />
              <meshStandardMaterial
                color="#1e293b"
                emissive="#3b82f6"
                emissiveIntensity={0.3}
                metalness={0.6}
                roughness={0.4}
              />
            </mesh>
            <Text
              position={[0, 0, 0.15]}
              fontSize={0.25}
              color="#3b82f6"
              anchorX="center"
              anchorY="middle"
            >
              LinkedIn
            </Text>
          </group>

          {/* Resume Button */}
          <group position={[3, 0, 0]}>
            <mesh
              onClick={() => window.open('/resume.pdf', '_blank')}
              onPointerOver={(e) => {
                e.stopPropagation()
                document.body.style.cursor = 'pointer'
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'default'
              }}
            >
              <boxGeometry args={[2.5, 0.8, 0.2]} />
              <meshStandardMaterial
                color="#1e293b"
                emissive="#64748b"
                emissiveIntensity={0.2}
                metalness={0.5}
                roughness={0.5}
              />
            </mesh>
            <Text
              position={[0, 0, 0.15]}
              fontSize={0.25}
              color="#94a3b8"
              anchorX="center"
              anchorY="middle"
            >
              Resume
            </Text>
          </group>
        </Float>
      </group>

      {/* Floating Code Symbols */}
      {['<', '/>', '{', '}', '()', '=>', '[]', '...'].map((symbol, i) => {
        const angle = (i / 8) * Math.PI * 2
        const radius = 8
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const y = (i % 3 - 1) * 2

        return (
          <Float
            key={i}
            speed={0.5 + Math.random() * 0.5}
            rotationIntensity={0.5}
            floatIntensity={0.3}
          >
            <Text
              position={[x, y, z]}
              fontSize={1}
              color="#3b82f6"
              anchorX="center"
              anchorY="middle"
            >
              {symbol}
            </Text>
          </Float>
        )
      })}

      {/* Ambient Particles */}
      {particles.map((particle, i) => (
        <Float
          key={i}
          speed={particle.speed}
          rotationIntensity={0.2}
          floatIntensity={0.1}
        >
          <mesh position={particle.position}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial
              color="#3b82f6"
              emissive="#1e40af"
              emissiveIntensity={0.5}
            />
          </mesh>
        </Float>
      ))}

      {/* Direction Indicator */}
      <Text
        position={[0, -3, -5]}
        fontSize={0.4}
        color="#64748b"
        anchorX="center"
        anchorY="middle"
      >
        Explore the corridor →
      </Text>
    </group>
  )
}

