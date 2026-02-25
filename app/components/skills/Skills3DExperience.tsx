'use client'

import { Suspense, useState, useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { skills } from '@/data/skills'
import Building3D from './Building3D'
import BuildingUI from './BuildingUI'
import FirstPersonControls, { FirstPersonControlsRef } from './FirstPersonControls'
import MobileControlsWrapper from './MobileControlsWrapper'
import TroikaTextConfigProvider from '../three/TroikaTextConfigProvider'

export type ViewMode = 'corridor' | 'room'
export type MovementMode = 'walking' | 'flying'

export default function Skills3DExperience() {
  const [currentRoomIndex, setCurrentRoomIndex] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('corridor')
  const [movementMode, setMovementMode] = useState<MovementMode>('walking')
  const [cameraPosition, setCameraPosition] = useState<[number, number, number]>([0, 1.6, 0])
  const [isMobile, setIsMobile] = useState(false)
  const controlsRef = useRef<FirstPersonControlsRef>(null)

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        ) || window.innerWidth < 768
      )
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Mobile movement handler
  const handleMobileMove = (direction: 'forward' | 'backward' | 'left' | 'right', active: boolean) => {
    if (controlsRef.current) {
      controlsRef.current.handleMobileMove(direction, active)
    }
  }

  // Mobile rotation handler
  const handleMobileRotate = (deltaX: number, deltaY: number) => {
    if (controlsRef.current) {
      controlsRef.current.handleMobileRotate(deltaX, deltaY)
    }
  }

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
      <TroikaTextConfigProvider>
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
              <FirstPersonControls 
                ref={controlsRef}
                onMobileRotate={isMobile ? () => {} : undefined}
                floorY={0}
                staircases={[]}
                totalFloors={0}
              />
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
      </TroikaTextConfigProvider>

      {/* UI Overlay */}
      <BuildingUI
        skills={skills}
        currentRoomIndex={currentRoomIndex}
        viewMode={viewMode}
        movementMode={movementMode}
        onExitRoom={exitRoom}
        onToggleMovementMode={() => setMovementMode(movementMode === 'walking' ? 'flying' : 'walking')}
      />

      {/* Mobile Controls */}
      {viewMode === 'corridor' && (
        <MobileControlsWrapper
          onMove={handleMobileMove}
          onRotate={handleMobileRotate}
        />
      )}
    </div>
  )
}
