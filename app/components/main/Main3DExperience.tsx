'use client'

import { Suspense, useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import MainBuilding3D from './MainBuilding3D'
import MainUI from './MainUI'
import SkillsCameraController from './SkillsCameraController'
import RoomCameraController from './RoomCameraController'
import CorridorCameraController from './CorridorCameraController'
import FirstPersonControls, { FirstPersonControlsRef } from '../skills/FirstPersonControls'
import MobileControlsWrapper from '../skills/MobileControlsWrapper'

export type ViewMode = 'corridor' | 'room'

const sections = [
  { id: 'about', name: 'About', category: 'main' },
  { id: 'skills', name: 'Skills', category: 'main' },
  { id: 'experience', name: 'Experience', category: 'main' },
  { id: 'projects', name: 'Projects', category: 'main' },
  { id: 'contact', name: 'Contact', category: 'main' },
]

export default function Main3DExperience() {
  const router = useRouter()
  const [currentRoomIndex, setCurrentRoomIndex] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('corridor')
  const [isMobile, setIsMobile] = useState(false)
  const controlsRef = useRef<FirstPersonControlsRef>(null)
  
  // State for Skills room navigation
  const [currentSkillRoomIndex, setCurrentSkillRoomIndex] = useState<number | null>(null)
  const [skillViewMode, setSkillViewMode] = useState<ViewMode>('corridor')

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
    // برای همه بخش‌ها، وارد room بشو
    // Reset camera controls first
    if (controlsRef.current) {
      // Unlock pointer if locked
      const canvas = document.querySelector('canvas')
      if (canvas && document.pointerLockElement === canvas) {
        document.exitPointerLock()
      }
    }
    
    setCurrentRoomIndex(roomIndex)
    setViewMode('room')
    
    // اگر Skills room باشه، viewMode را به corridor تنظیم کن تا راهروی Skills نمایش داده بشه
    if (sections[roomIndex].id === 'skills') {
      setSkillViewMode('corridor')
      setCurrentSkillRoomIndex(null)
    }
  }

  const exitRoom = () => {
    // اگر در Skills room هستیم، اول از Skills room خارج بشو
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
          {/* Camera Controller for main corridor */}
          {viewMode === 'corridor' && currentRoomIndex === null && (
            <CorridorCameraController
              isActive={true}
              viewMode={viewMode}
            />
          )}

          {/* Camera Controller for Skills room */}
          {currentRoomIndex !== null && sections[currentRoomIndex].id === 'skills' && (
            <SkillsCameraController
              isInSkillsRoom={true}
              skillViewMode={skillViewMode}
            />
          )}

          {/* Camera Controller for regular rooms */}
          {currentRoomIndex !== null && sections[currentRoomIndex].id !== 'skills' && viewMode === 'room' && (
            <RoomCameraController
              roomPosition={[
                (currentRoomIndex % 2 === 0 ? -8 : 8),
                0,
                currentRoomIndex * 3 - (sections.length * 3) / 2 + 1.5
              ]}
              isActive={true}
              viewMode={viewMode}
            />
          )}

          {/* Controls based on current view */}
          {viewMode === 'corridor' || (currentRoomIndex !== null && sections[currentRoomIndex].id === 'skills' && skillViewMode === 'corridor') ? (
            <>
              {/* First Person Controls for walking in corridor */}
              <FirstPersonControls 
                ref={controlsRef}
                onMobileRotate={isMobile ? () => {} : undefined}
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
          
          <MainBuilding3D
            sections={sections}
            currentRoomIndex={currentRoomIndex}
            viewMode={viewMode}
            onEnterRoom={enterRoom}
            onExitRoom={exitRoom}
            currentSkillRoomIndex={currentSkillRoomIndex}
            skillViewMode={skillViewMode}
            onEnterSkillRoom={enterSkillRoom}
            onExitSkillRoom={exitSkillRoom}
          />
        </Suspense>
      </Canvas>

      {/* UI Overlay */}
      <MainUI
        sections={sections}
        currentRoomIndex={currentRoomIndex}
        viewMode={viewMode}
        onExitRoom={exitRoom}
      />

      {/* Mobile Controls */}
      {isMobile && (viewMode === 'corridor' || (currentRoomIndex !== null && sections[currentRoomIndex].id === 'skills' && skillViewMode === 'corridor')) && (
        <MobileControlsWrapper
          onMove={handleMobileMove}
          onRotate={handleMobileRotate}
        />
      )}
    </div>
  )
}

