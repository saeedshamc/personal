'use client'

import { Suspense, useState, useEffect, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import House3D from '../house/House3D'
import HouseUI from './HouseUI'
import FirstPersonControls, { FirstPersonControlsRef, StaircaseInfo } from '../skills/FirstPersonControls'
import MobileControlsWrapper from '../skills/MobileControlsWrapper'
import TroikaTextConfigProvider from '../three/TroikaTextConfigProvider'
import { Project } from '@/data/projects'
import { playChimeSound, playClickSound } from '@/lib/audio'

export type ViewMode = 'corridor' | 'room'
export type CameraMode = 'first-person' | 'orbit-exterior' | 'orbit-floor' | 'city-skyline'
export type TimeOfDay = 'day' | 'sunset' | 'night' | 'auto'

export const sections = [
  { id: 'skills', name: 'مهارت‌ها (Skills)', category: 'main' },
  { id: 'about', name: 'درباره من (About)', category: 'main' },
  { id: 'experience', name: 'سوابق کاری (Experience)', category: 'main' },
  { id: 'projects', name: 'پروژه‌ها (Projects)', category: 'main' },
  { id: 'contact', name: 'ارتباط و پنت‌هاوس (Contact)', category: 'main' },
]

const FLOOR_HEIGHT = 5
const FLOOR_WIDTH = 28
const STAIRCASE_X = FLOOR_WIDTH / 2 + 2

export default function Main3DExperience() {
  const [currentFloor, setCurrentFloor] = useState(0)
  const [currentRoomIndex, setCurrentRoomIndex] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('corridor')
  const [cameraMode, setCameraMode] = useState<CameraMode>('first-person')
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('night')
  const [isMobile, setIsMobile] = useState(false)
  const controlsRef = useRef<FirstPersonControlsRef>(null)

  // Interactive Modals State
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [showWorkstationModal, setShowWorkstationModal] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const [currentSkillRoomIndex, setCurrentSkillRoomIndex] = useState<number | null>(null)
  const [skillViewMode, setSkillViewMode] = useState<ViewMode>('corridor')

  const staircases = useMemo<StaircaseInfo[]>(() => {
    const result: StaircaseInfo[] = []
    const totalFloors = sections.length + 1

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

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev))
    }, 4000)
  }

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
    playChimeSound()
    setCurrentFloor(floor)
    setCurrentRoomIndex(null)
    setViewMode('corridor')
    showToast(`انتقال به ${floor === 0 ? 'لابی' : `طبقه ${floor}: ${sections[floor - 1]?.name}`}`)
  }

  const handleFloorChange = (floor: number) => {
    if (floor !== currentFloor) {
      setCurrentFloor(floor)
      showToast(`ورود به ${floor === 0 ? 'لابی' : `طبقه ${floor}: ${sections[floor - 1]?.name}`}`)
    }
  }

  const enterRoom = (roomIndex: number) => {
    playClickSound()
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
    playClickSound()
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
    playClickSound()
    setCurrentSkillRoomIndex(skillIndex)
    setSkillViewMode('room')
  }

  const exitSkillRoom = () => {
    playClickSound()
    setCurrentSkillRoomIndex(null)
    setSkillViewMode('corridor')
  }

  const handleBrewCoffee = () => {
    showToast('☕ اسپرسوی خوش‌طعم تازه آماده شد! نوش جان.')
  }

  const handleInteractWorkstation = () => {
    setShowWorkstationModal(true)
  }

  const handleLookTelescope = () => {
    setCameraMode('city-skyline')
    showToast('🔭 نمای زوم روی آسمان‌خراش‌ها و افق درخشان شهر!')
  }

  // Camera initial positions based on mode
  const getCameraPosition = (): [number, number, number] => {
    const floorY = currentFloor * FLOOR_HEIGHT
    switch (cameraMode) {
      case 'orbit-exterior':
        return [45, 25, 45]
      case 'orbit-floor':
        return [18, floorY + 8, 18]
      case 'city-skyline':
        return [0, floorY + 1.8, -12]
      case 'first-person':
      default:
        return [0, floorY + 1.6, 5]
    }
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-dark-900 select-none">
      <TroikaTextConfigProvider>
        <Canvas
          gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
          dpr={[1, 1.5]}
          className="absolute inset-0"
        >
          <PerspectiveCamera
            makeDefault
            position={getCameraPosition()}
            fov={70}
          />

          {/* Time of Day Lighting Rig Manager */}
          <SceneLighting timeOfDay={timeOfDay} currentFloor={currentFloor} />

          <Suspense fallback={null}>
            {/* Camera Controls Selection */}
            {cameraMode === 'first-person' && (viewMode === 'corridor' || (currentRoomIndex !== null && sections[currentRoomIndex].id === 'skills' && skillViewMode === 'corridor')) ? (
              <FirstPersonControls
                ref={controlsRef}
                onMobileRotate={isMobile ? () => {} : undefined}
                floorY={currentFloor * FLOOR_HEIGHT}
                staircases={staircases}
                onFloorChange={handleFloorChange}
                totalFloors={sections.length}
              />
            ) : cameraMode === 'orbit-exterior' ? (
              <OrbitControls
                makeDefault
                enableZoom={true}
                enablePan={true}
                minDistance={15}
                maxDistance={150}
                target={[8, 15, 0]}
              />
            ) : cameraMode === 'city-skyline' ? (
              <OrbitControls
                makeDefault
                enableZoom={true}
                enablePan={false}
                minDistance={2}
                maxDistance={35}
                target={[0, currentFloor * FLOOR_HEIGHT + 2, -50]}
              />
            ) : (
              <OrbitControls
                makeDefault
                enableZoom={true}
                enablePan={true}
                minDistance={4}
                maxDistance={35}
                target={[0, currentFloor * FLOOR_HEIGHT + 1.8, 0]}
                enableRotate={true}
              />
            )}

            {/* 3D House, Skyline & Accessories */}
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
              onSelectProject={(proj) => setSelectedProject(proj)}
              onInteractWorkstation={handleInteractWorkstation}
              onLookTelescope={handleLookTelescope}
              onBrewCoffee={handleBrewCoffee}
            />
          </Suspense>
        </Canvas>
      </TroikaTextConfigProvider>

      {/* Persian UI Overlay with Unified Bottom Control Dock */}
      <HouseUI
        sections={sections}
        currentFloor={currentFloor}
        currentRoomIndex={currentRoomIndex}
        viewMode={viewMode}
        cameraMode={cameraMode}
        onCameraModeChange={(mode) => {
          playClickSound()
          setCameraMode(mode)
        }}
        timeOfDay={timeOfDay}
        onTimeOfDayChange={(tod) => {
          playClickSound()
          setTimeOfDay(tod)
          showToast(
            tod === 'day'
              ? '☀️ حالت روز فعال شد (روشنایی کامل)'
              : tod === 'sunset'
              ? '🌅 حالت غروب آفتاب فعال شد (طلایی)'
              : tod === 'night'
              ? '🌙 حالت شب و آسمان پرستاره فعال شد'
              : '⏱️ حالت چرخه خودکار شبانه‌روز فعال شد'
          )
        }}
        onExitRoom={exitRoom}
        onChangeFloor={changeFloor}
        selectedProject={selectedProject}
        onCloseProject={() => setSelectedProject(null)}
        showWorkstationModal={showWorkstationModal}
        onCloseWorkstation={() => setShowWorkstationModal(false)}
        toastMessage={toastMessage}
      />

      {/* Mobile Controls for touch devices */}
      {isMobile && cameraMode === 'first-person' && (viewMode === 'corridor' || (currentRoomIndex !== null && sections[currentRoomIndex].id === 'skills' && skillViewMode === 'corridor')) && (
        <MobileControlsWrapper
          onMove={handleMobileMove}
          onRotate={handleMobileRotate}
        />
      )}
    </div>
  )
}

// Scene Lighting Component reacting to Time of Day & Auto Cycle
function SceneLighting({ timeOfDay, currentFloor }: { timeOfDay: TimeOfDay; currentFloor: number }) {
  const ambRef = useRef<THREE.AmbientLight>(null)
  const dirRef = useRef<THREE.DirectionalLight>(null)
  const pointRef = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    let effectiveTOD = timeOfDay
    if (timeOfDay === 'auto') {
      const t = (state.clock.elapsedTime * 0.05) % 3
      if (t < 1) effectiveTOD = 'day'
      else if (t < 2) effectiveTOD = 'sunset'
      else effectiveTOD = 'night'
    }

    if (ambRef.current && dirRef.current && pointRef.current) {
      if (effectiveTOD === 'day') {
        ambRef.current.color.set('#ffffff')
        ambRef.current.intensity = 0.7
        dirRef.current.color.set('#fffbeb')
        dirRef.current.intensity = 1.4
        dirRef.current.position.set(30, 50, 25)
        pointRef.current.intensity = 0.4
      } else if (effectiveTOD === 'sunset') {
        ambRef.current.color.set('#fed7aa')
        ambRef.current.intensity = 0.5
        dirRef.current.color.set('#f97316')
        dirRef.current.intensity = 1.1
        dirRef.current.position.set(50, 15, 25)
        pointRef.current.intensity = 0.6
      } else {
        // night
        ambRef.current.color.set('#1e293b')
        ambRef.current.intensity = 0.3
        dirRef.current.color.set('#38bdf8')
        dirRef.current.intensity = 0.5
        dirRef.current.position.set(-30, 40, -25)
        pointRef.current.intensity = 0.9
      }
    }
  })

  return (
    <>
      <ambientLight ref={ambRef} intensity={0.5} />
      <directionalLight ref={dirRef} position={[30, 45, 25]} intensity={1.2} castShadow />
      <pointLight ref={pointRef} position={[0, currentFloor * FLOOR_HEIGHT + 4, 0]} intensity={0.6} color="#fef08a" distance={15} />
    </>
  )
}
