'use client'

import { Suspense, useState, useEffect, useRef, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import House3D from '../house/House3D'
import HouseUI from './HouseUI'
import FirstPersonControls, { FirstPersonControlsRef, StaircaseInfo } from '../skills/FirstPersonControls'
import MobileControlsWrapper from '../skills/MobileControlsWrapper'
import TroikaTextConfigProvider from '../three/TroikaTextConfigProvider'

export type ViewMode = 'corridor' | 'room'

const sections = [
  { id: 'skills', name: 'Skills', category: 'main' },
  { id: 'about', name: 'About', category: 'main' },
  { id: 'experience', name: 'Experience', category: 'main' },
  { id: 'projects', name: 'Projects', category: 'main' },
  { id: 'contact', name: 'Contact', category: 'main' },
]

const FLOOR_HEIGHT = 5
const FLOOR_WIDTH = 28
const STAIRCASE_X = FLOOR_WIDTH / 2 + 2

export default function Main3DExperience() {
  const [currentFloor, setCurrentFloor] = useState(0)
  const [currentRoomIndex, setCurrentRoomIndex] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('corridor')
  const [isMobile, setIsMobile] = useState(false)
  const controlsRef = useRef<FirstPersonControlsRef>(null)
  
  const [currentSkillRoomIndex, setCurrentSkillRoomIndex] = useState<number | null>(null)
  const [skillViewMode, setSkillViewMode] = useState<ViewMode>('corridor')

  const staircases = useMemo<StaircaseInfo[]>(() => {
    const result: StaircaseInfo[] = []
    const totalFloors = sections.length + 1
    
    // All staircases are in the external tower at STAIRCASE_X
    for (let i = 0; i < totalFloors - 1; i++) {
      const yPosition = i * FLOOR_HEIGHT
      result.push({
        position: [STAIRCASE_X, yPosition, 0],
        fromFloor: i,
        toFloor: i + 1,
      })
    }
    
    return result
  }, [])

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

  const handleMobileMove = (direction: 'forward' | 'backward' | 'left' | 'right', active: boolean) => {
    if (controlsRef.current) {
      controlsRef.current.handleMobileMove(direction, active)
    }
  }

  const handleMobileRotate = (deltaX: number, deltaY: number) => {
    if (controlsRef.current) {
      controlsRef.current.handleMobileRotate(deltaX, deltaY)
    }
  }

  const changeFloor = (floor: number) => {
    setCurrentFloor(floor)
    setCurrentRoomIndex(null)
    setViewMode('corridor')
  }

  const handleFloorChange = (floor: number) => {
    if (floor !== currentFloor) {
      setCurrentFloor(floor)
    }
  }

  const enterRoom = (roomIndex: number) => {
    if (controlsRef.current) {
      const canvas = document.querySelector('canvas')
      if (canvas && document.pointerLockElement === canvas) {
        document.exitPointerLock()
      }
    }
    
    setCurrentRoomIndex(roomIndex)
    setViewMode('room')
    
    if (sections[roomIndex].id === 'skills') {
      setSkillViewMode('corridor')
      setCurrentSkillRoomIndex(null)
    }
  }

  const exitRoom = () => {
    if (currentRoomIndex !== null && sections[currentRoomIndex].id === 'skills') {
      if (skillViewMode === 'room' && currentSkillRoomIndex !== null) {
        setCurrentSkillRoomIndex(null)
        setSkillViewMode('corridor')
        return
      }
    }
    
    setCurrentRoomIndex(null)
    setViewMode('corridor')
  }

  const enterSkillRoom = (skillIndex: number) => {
    setCurrentSkillRoomIndex(skillIndex)
    setSkillViewMode('room')
  }

  const exitSkillRoom = () => {
    setCurrentSkillRoomIndex(null)
    setSkillViewMode('corridor')
  }

  const getCameraYPosition = () => {
    return currentFloor * FLOOR_HEIGHT + 1.6
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-dark-900">
      <TroikaTextConfigProvider>
      <Canvas
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
        className="absolute inset-0"
      >
        <PerspectiveCamera 
          makeDefault 
          position={[0, getCameraYPosition(), 5]} 
          fov={75} 
        />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#3b82f6" />
        <pointLight position={[0, 10 + currentFloor * FLOOR_HEIGHT, 0]} intensity={0.5} color="#3b82f6" />

        <Suspense fallback={null}>
          {viewMode === 'corridor' || (currentRoomIndex !== null && sections[currentRoomIndex].id === 'skills' && skillViewMode === 'corridor') ? (
            <FirstPersonControls 
              ref={controlsRef}
              onMobileRotate={isMobile ? () => {} : undefined}
              floorY={currentFloor * FLOOR_HEIGHT}
              staircases={staircases}
              onFloorChange={handleFloorChange}
              totalFloors={sections.length}
            />
          ) : (
            <OrbitControls
              enableZoom={true}
              enablePan={false}
              minDistance={3}
              maxDistance={8}
              enableRotate={true}
            />
          )}
          
          <House3D
            sections={sections}
            currentFloor={currentFloor}
            currentRoomIndex={currentRoomIndex}
            viewMode={viewMode}
            onEnterRoom={enterRoom}
            onExitRoom={exitRoom}
            onChangeFloor={changeFloor}
            currentSkillRoomIndex={currentSkillRoomIndex}
            skillViewMode={skillViewMode}
            onEnterSkillRoom={enterSkillRoom}
            onExitSkillRoom={exitSkillRoom}
          />
        </Suspense>
      </Canvas>
      </TroikaTextConfigProvider>

      <HouseUI
        sections={sections}
        currentFloor={currentFloor}
        currentRoomIndex={currentRoomIndex}
        viewMode={viewMode}
        onExitRoom={exitRoom}
        onChangeFloor={changeFloor}
      />

      {isMobile && (viewMode === 'corridor' || (currentRoomIndex !== null && sections[currentRoomIndex].id === 'skills' && skillViewMode === 'corridor')) && (
        <MobileControlsWrapper
          onMove={handleMobileMove}
          onRotate={handleMobileRotate}
        />
      )}
    </div>
  )
}
