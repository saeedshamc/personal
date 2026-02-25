'use client'

import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import TroikaTextConfigProvider from './TroikaTextConfigProvider'

// Code symbols to display
const CODE_SYMBOLS = ['<', '/', '>', '{', '}', '(', ')', ';', '=', '=>', 'const', 'let', 'var', 'function', 'return']

interface FloatingSymbolProps {
  position: [number, number, number]
  symbol: string
  speed: number
}

function FloatingSymbol({ position, symbol, speed }: FloatingSymbolProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      // Floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed + position[0]) * 0.5
      meshRef.current.rotation.y += 0.01
      meshRef.current.rotation.x += 0.005

      // Scale on hover
      if (hovered) {
        meshRef.current.scale.lerp(new THREE.Vector3(1.2, 1.2, 1.2), 0.1)
      } else {
        meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1)
      }
    }
  })

  return (
    <Text
      ref={meshRef}
      position={position}
      fontSize={0.3}
      color={hovered ? '#3b82f6' : '#64748b'}
      anchorX="center"
      anchorY="middle"
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {symbol}
    </Text>
  )
}

interface ParticleProps {
  position: [number, number, number]
  speed: number
}

function Particle({ position, speed }: ParticleProps) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3
      meshRef.current.rotation.x += 0.01
      meshRef.current.rotation.y += 0.01
    }
  })

  return (
    <mesh ref={meshRef} position={position}>
      <octahedronGeometry args={[0.05, 0]} />
      <meshStandardMaterial
        color="#3b82f6"
        emissive="#1e40af"
        emissiveIntensity={0.5}
        transparent
        opacity={0.6}
      />
    </mesh>
  )
}

export default function BackgroundScene() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Generate random positions for symbols and particles
  const symbols = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10,
      ] as [number, number, number],
      symbol: CODE_SYMBOLS[Math.floor(Math.random() * CODE_SYMBOLS.length)],
      speed: 0.5 + Math.random() * 0.5,
    }))
  }, [])

  const particles = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15,
      ] as [number, number, number],
      speed: 0.3 + Math.random() * 0.4,
    }))
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="fixed inset-0 -z-10">
      <TroikaTextConfigProvider>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        <pointLight position={[-10, -10, -10]} intensity={0.3} color="#3b82f6" />

        {symbols.map((item, index) => (
          <FloatingSymbol
            key={`symbol-${index}`}
            position={item.position}
            symbol={item.symbol}
            speed={item.speed}
          />
        ))}

        {particles.map((item, index) => (
          <Particle
            key={`particle-${index}`}
            position={item.position}
            speed={item.speed}
          />
        ))}

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>
      </TroikaTextConfigProvider>
    </div>
  )
}
