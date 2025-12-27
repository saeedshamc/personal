'use client'

import { useEffect, useRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface CorridorCameraControllerProps {
  isActive: boolean
  viewMode: 'corridor' | 'room'
}

export default function CorridorCameraController({
  isActive,
  viewMode,
}: CorridorCameraControllerProps) {
  const { camera } = useThree()
  const hasInitialized = useRef(false)

  useEffect(() => {
    if (isActive && viewMode === 'corridor' && !hasInitialized.current) {
      // وقتی به corridor برمی‌گردیم، دوربین را به موقعیت اولیه برگردان
      const targetPosition = new THREE.Vector3(0, 1.6, 0)
      const targetRotation = new THREE.Euler(0, 0, 0)
      
      // Reset immediately for better UX
      camera.position.copy(targetPosition)
      camera.rotation.copy(targetRotation)
      hasInitialized.current = true
    } else if (!isActive || viewMode === 'room') {
      hasInitialized.current = false
    }
  }, [isActive, viewMode, camera])

  return null
}

