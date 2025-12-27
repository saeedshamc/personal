'use client'

import { useEffect, useRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface RoomCameraControllerProps {
  roomPosition: [number, number, number]
  isActive: boolean
  viewMode: 'corridor' | 'room'
}

export default function RoomCameraController({
  roomPosition,
  isActive,
  viewMode,
}: RoomCameraControllerProps) {
  const { camera } = useThree()
  const hasInitialized = useRef(false)
  const targetPositionRef = useRef<THREE.Vector3 | null>(null)
  const lookAtRef = useRef<THREE.Vector3 | null>(null)

  useEffect(() => {
    if (isActive && viewMode === 'room' && !hasInitialized.current) {
      // وقتی وارد room می‌شویم، دوربین را به موقعیت room منتقل کن
      // Room position + offset برای بهتر دیدن
      const targetPosition = new THREE.Vector3(
        roomPosition[0],
        roomPosition[1] + 1.6, // Eye level
        roomPosition[2] + 5 // کمی عقب‌تر برای بهتر دیدن room
      )

      targetPositionRef.current = targetPosition
      lookAtRef.current = new THREE.Vector3(...roomPosition)
      hasInitialized.current = true
    } else if (!isActive || viewMode === 'corridor') {
      hasInitialized.current = false
      targetPositionRef.current = null
      lookAtRef.current = null
    }
  }, [isActive, viewMode, roomPosition, camera])

  useFrame(() => {
    if (hasInitialized.current && targetPositionRef.current && lookAtRef.current) {
      // Smooth transition to room position
      camera.position.lerp(targetPositionRef.current, 0.1)
      
      // Look at room center
      camera.lookAt(lookAtRef.current)
    }
  })

  return null
}

