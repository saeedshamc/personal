'use client'

import { useEffect, useRef, useImperativeHandle, forwardRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface DoorProximityDetectorProps {
  onEnter: () => void
  onNearDoor?: (isNear: boolean) => void
  detectionDistance?: number
}

export interface DoorProximityDetectorRef {
  checkProximity: (worldPosition: THREE.Vector3) => void
}

const DoorProximityDetector = forwardRef<DoorProximityDetectorRef, DoorProximityDetectorProps>(
  ({ onEnter, onNearDoor, detectionDistance = 2.5 }, ref) => {
    const { camera } = useThree()
    const isNearRef = useRef(false)

    useImperativeHandle(ref, () => ({
      checkProximity: (worldPosition: THREE.Vector3) => {
        // Calculate distance from camera to door
        const distance = camera.position.distanceTo(worldPosition)
        
        // Check if near door
        const isNear = distance <= detectionDistance
        
        if (isNear !== isNearRef.current) {
          isNearRef.current = isNear
          if (onNearDoor) {
            onNearDoor(isNear)
          }
        }
      },
    }))

    useFrame(() => {
      // This will be called by parent component
    })

    useEffect(() => {
      const handleKeyPress = (event: KeyboardEvent) => {
        if ((event.key === 'Enter' || event.keyCode === 13) && isNearRef.current) {
          event.preventDefault()
          onEnter()
        }
      }

      window.addEventListener('keydown', handleKeyPress)
      return () => {
        window.removeEventListener('keydown', handleKeyPress)
      }
    }, [onEnter])

    return null
  }
)

DoorProximityDetector.displayName = 'DoorProximityDetector'

export default DoorProximityDetector

