'use client'

import { useRef, useEffect } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface HouseCameraControllerProps {
  currentFloor: number
  isActive: boolean
}

const FLOOR_HEIGHT = 5
const CAMERA_HEIGHT = 1.6

export default function HouseCameraController({
  currentFloor,
  isActive,
}: HouseCameraControllerProps) {
  const { camera } = useThree()
  const targetPosition = useRef(new THREE.Vector3(0, CAMERA_HEIGHT, 5))
  const currentPosition = useRef(new THREE.Vector3(0, CAMERA_HEIGHT, 5))
  const isTransitioning = useRef(false)
  const transitionProgress = useRef(0)

  useEffect(() => {
    if (isActive) {
      const newY = currentFloor * FLOOR_HEIGHT + CAMERA_HEIGHT
      targetPosition.current.set(0, newY, 5)
      isTransitioning.current = true
      transitionProgress.current = 0
    }
  }, [currentFloor, isActive])

  useFrame((_, delta) => {
    if (!isActive) return

    if (isTransitioning.current) {
      transitionProgress.current += delta * 0.8
      
      if (transitionProgress.current >= 1) {
        transitionProgress.current = 1
        isTransitioning.current = false
      }

      const t = easeInOutCubic(transitionProgress.current)
      currentPosition.current.lerp(targetPosition.current, t)
      camera.position.copy(currentPosition.current)
    }
  })

  return null
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}
