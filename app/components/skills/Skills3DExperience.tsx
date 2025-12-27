'use client'

import { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { skills } from '@/data/skills'
import Building3D from './Building3D'
import BuildingUI from './BuildingUI'
import FirstPersonControls from './FirstPersonControls'

export type ViewMode = 'corridor' | 'room'
export type MovementMode = 'walking' | 'flying'

export default function Skills3DExperience() {
  const [currentRoomIndex, setCurrentRoomIndex] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('corridor')
  const [movementMode, setMovementMode] = useState<MovementMode>('walking')
  const [cameraPosition, setCameraPosition] = useState<[number, number, number]>([0, 1.6, 0])

  // Keyboard controls for movement
  useEffect(() => {
    const keys: { [key: string]: boolean } = {}
    
    const handleKeyDown = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = true
    }
    
    const handleKeyUp = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = false
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  const enterRoom = (roomIndex: number) => {
    setCurrentRoomIndex(roomIndex)
    setViewMode('room')
  }

  const exitRoom = () => {
    setCurrentRoomIndex(null)
    setViewMode('corridor')
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-dark-900">
      {/* 3D Canvas */}
      <Canvas
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
        className="absolute inset-0"
      >
        <PerspectiveCamera 
          makeDefault 
          position={[0, 1.6, 0]} 
          fov={75} 
        />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#3b82f6" />
        <pointLight position={[0, 10, 0]} intensity={0.5} color="#3b82f6" />

        <Suspense fallback={null}>
          {viewMode === 'corridor' ? (
            <>
              {/* First Person Controls for walking in corridor */}
              <FirstPersonControls />
            </>
          ) : (
            <OrbitControls
              enableZoom={true}
              enablePan={false}
              minDistance={3}
              maxDistance={8}
              enableRotate={true}
            />
          )}
          
          <Building3D
            skills={skills}
            currentRoomIndex={currentRoomIndex}
            viewMode={viewMode}
            onEnterRoom={enterRoom}
            onExitRoom={exitRoom}
          />
        </Suspense>
      </Canvas>

      {/* UI Overlay */}
      <BuildingUI
        skills={skills}
        currentRoomIndex={currentRoomIndex}
        viewMode={viewMode}
        movementMode={movementMode}
        onExitRoom={exitRoom}
        onToggleMovementMode={() => setMovementMode(movementMode === 'walking' ? 'flying' : 'walking')}
      />
    </div>
  )
}
