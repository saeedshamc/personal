'use client'

import { useRef, useEffect, useImperativeHandle, forwardRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PointerLockControls } from '@react-three/drei'
import * as THREE from 'three'

export interface StaircaseInfo {
  position: [number, number, number]
  fromFloor: number
  toFloor: number
}

interface FirstPersonControlsProps {
  onMobileMove?: (direction: 'forward' | 'backward' | 'left' | 'right', active: boolean) => void
  onMobileRotate?: (deltaX: number, deltaY: number) => void
  floorY?: number
  staircases?: StaircaseInfo[]
  onFloorChange?: (floor: number) => void
  totalFloors?: number
}

export interface FirstPersonControlsRef {
  handleMobileMove: (direction: 'forward' | 'backward' | 'left' | 'right', active: boolean) => void
  handleMobileRotate: (deltaX: number, deltaY: number) => void
}

const FLOOR_HEIGHT = 5
const STAIR_COUNT_PER_FLIGHT = 8
const STAIR_DEPTH = 0.35
const STAIR_WIDTH = 2.0
const LANDING_SIZE = 2.5
const HALF_FLOOR_HEIGHT = FLOOR_HEIGHT / 2

const FirstPersonControls = forwardRef<FirstPersonControlsRef, FirstPersonControlsProps>(
  ({ onMobileMove, onMobileRotate, floorY = 0, staircases = [], onFloorChange, totalFloors = 5 }, ref) => {
    const { camera } = useThree()
    const moveForward = useRef(false)
    const moveBackward = useRef(false)
    const moveLeft = useRef(false)
    const moveRight = useRef(false)
    const canJump = useRef(false)
    const velocity = useRef(new THREE.Vector3())
    const direction = useRef(new THREE.Vector3())
    const controlsRef = useRef<any>(null)
    const mobileRotationRef = useRef({ x: 0, y: 0 })
    const lastFloorRef = useRef(0)

    const cameraHeight = 1.6
    const moveSpeed = 4.5
    const jumpVelocity = 4.0
    const rotationSpeed = 0.0055

    useImperativeHandle(ref, () => ({
      handleMobileMove: (dir: 'forward' | 'backward' | 'left' | 'right', active: boolean) => {
        switch (dir) {
          case 'forward':
            moveForward.current = active
            break
          case 'backward':
            moveBackward.current = active
            break
          case 'left':
            moveLeft.current = active
            break
          case 'right':
            moveRight.current = active
            break
        }
      },
      handleMobileRotate: (deltaX: number, deltaY: number) => {
        mobileRotationRef.current.x = deltaX
        mobileRotationRef.current.y = deltaY
      },
    }))

    const getGroundHeight = (x: number, z: number, cameraY: number): { height: number; onStairs: boolean; currentFloor: number } => {
      const flightLength = STAIR_COUNT_PER_FLIGHT * STAIR_DEPTH
      const halfWidth = STAIR_WIDTH / 2
      const margin = 0.7

      const FLOOR_WIDTH = 28
      const walkwayStartX = FLOOR_WIDTH / 2
      const walkwayEndX = walkwayStartX + 4
      const walkwayHalfWidth = 1.5

      // فقط راه‌پله‌ای را در نظر بگیر که ارتفاع دوربین در محدودهٔ آن است (تا از طبقه اول بالاتر بتوان رفت)
      const relevantStaircases = staircases.filter((stair) => {
        const [ , sy ] = stair.position
        return cameraY >= sy - 0.8 && cameraY <= sy + FLOOR_HEIGHT + 0.8
      })

      for (const staircase of relevantStaircases) {
        const [sx, sy, sz] = staircase.position
        const localX = x - sx
        const localZ = z - sz

        // First flight: جهت +X
        if (
          localX >= -margin &&
          localX <= flightLength + margin &&
          localZ >= -halfWidth - margin &&
          localZ <= halfWidth + margin
        ) {
          const progress = Math.max(0, Math.min(1, localX / flightLength))
          const stairHeight = sy + progress * HALF_FLOOR_HEIGHT
          return { height: stairHeight, onStairs: true, currentFloor: staircase.fromFloor }
        }

        // Landing
        const landingX1 = flightLength - margin
        const landingX2 = flightLength + LANDING_SIZE + margin
        const landingZ1 = -LANDING_SIZE - margin
        const landingZ2 = halfWidth + margin
        if (
          localX >= landingX1 &&
          localX <= landingX2 &&
          localZ >= landingZ1 &&
          localZ <= landingZ2
        ) {
          return { height: sy + HALF_FLOOR_HEIGHT, onStairs: true, currentFloor: staircase.fromFloor }
        }

        // Second flight: جهت -Z
        const flight2CenterX = flightLength + LANDING_SIZE / 2 - STAIR_WIDTH / 2
        const flight2StartZ = -LANDING_SIZE
        if (
          localX >= flight2CenterX - halfWidth - margin &&
          localX <= flight2CenterX + halfWidth + margin &&
          localZ >= flight2StartZ - flightLength - margin &&
          localZ <= flight2StartZ + margin
        ) {
          const progress = Math.max(0, Math.min(1, (flight2StartZ - localZ) / flightLength))
          const stairHeight = sy + HALF_FLOOR_HEIGHT + progress * HALF_FLOOR_HEIGHT
          let currentFloor = staircase.fromFloor
          if (progress >= 0.8) currentFloor = staircase.toFloor
          return { height: stairHeight, onStairs: true, currentFloor }
        }
      }

      // راهروی اتصال (walkway)
      if (
        x >= walkwayStartX - margin &&
        x <= walkwayEndX + margin &&
        z >= -walkwayHalfWidth - margin &&
        z <= walkwayHalfWidth + margin
      ) {
        const estimatedFloor = Math.round(floorY / FLOOR_HEIGHT)
        return { height: floorY, onStairs: false, currentFloor: estimatedFloor }
      }

      const currentFloor = Math.round(floorY / FLOOR_HEIGHT)
      return { height: floorY, onStairs: false, currentFloor }
    }

    useEffect(() => {
      const onKeyDown = (event: KeyboardEvent) => {
        switch (event.code) {
          case 'ArrowUp':
          case 'KeyW':
            moveForward.current = true
            break
          case 'ArrowLeft':
          case 'KeyA':
            moveLeft.current = true
            break
          case 'ArrowDown':
          case 'KeyS':
            moveBackward.current = true
            break
          case 'ArrowRight':
          case 'KeyD':
            moveRight.current = true
            break
          case 'Space':
            if (canJump.current === true) {
              velocity.current.y += jumpVelocity
              canJump.current = false
            }
            break
        }
      }

      const onKeyUp = (event: KeyboardEvent) => {
        switch (event.code) {
          case 'ArrowUp':
          case 'KeyW':
            moveForward.current = false
            break
          case 'ArrowLeft':
          case 'KeyA':
            moveLeft.current = false
            break
          case 'ArrowDown':
          case 'KeyS':
            moveBackward.current = false
            break
          case 'ArrowRight':
          case 'KeyD':
            moveRight.current = false
            break
        }
      }

      document.addEventListener('keydown', onKeyDown)
      document.addEventListener('keyup', onKeyUp)

      return () => {
        document.removeEventListener('keydown', onKeyDown)
        document.removeEventListener('keyup', onKeyUp)
      }
    }, [])

    useFrame((state, delta) => {
      if (mobileRotationRef.current.x !== 0 || mobileRotationRef.current.y !== 0) {
        const euler = new THREE.Euler().setFromQuaternion(camera.quaternion)
        
        euler.y -= mobileRotationRef.current.x * rotationSpeed
        euler.x -= mobileRotationRef.current.y * rotationSpeed
        euler.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, euler.x))
        
        camera.quaternion.setFromEuler(euler)
        
        mobileRotationRef.current.x *= 0.85
        mobileRotationRef.current.y *= 0.85
      }

      const isMobile = onMobileRotate !== undefined
      if (controlsRef.current && !controlsRef.current.isLocked && !isMobile) return

      const euler = new THREE.Euler(0, 0, 0, 'YXZ')
      euler.setFromQuaternion(camera.quaternion)

      direction.current.set(0, 0, 0)

      if (moveForward.current) {
        direction.current.z -= 1
      }
      if (moveBackward.current) {
        direction.current.z += 1
      }
      if (moveLeft.current) {
        direction.current.x -= 1
      }
      if (moveRight.current) {
        direction.current.x += 1
      }

      direction.current.normalize()

      const moveVector = new THREE.Vector3()
      moveVector.set(
        direction.current.x,
        0,
        direction.current.z
      )
      moveVector.applyQuaternion(camera.quaternion)
      moveVector.y = 0
      moveVector.normalize()

      velocity.current.x = moveVector.x * moveSpeed
      velocity.current.z = moveVector.z * moveSpeed

      const newX = camera.position.x + velocity.current.x * delta
      const newZ = camera.position.z + velocity.current.z * delta

      let clampedX = newX
      let clampedZ = newZ

      // Room bounds: [-13.2 to 13.2 on X and Z]
      // Walkway doorway on East wall: x from 12.8 to 18.5, |z| <= 1.3
      // Staircase tower: x from 15.5 to 22.5, z from -6.8 to 1.8
      if (clampedX > 13.2) {
        if (clampedX < 16.0 && Math.abs(clampedZ) > 1.3) {
          clampedX = 13.2
        } else {
          clampedX = Math.min(22.5, clampedX)
          clampedZ = Math.max(-6.8, Math.min(1.8, clampedZ))
        }
      } else {
        clampedX = Math.max(-13.2, Math.min(13.2, clampedX))
        clampedZ = Math.max(-13.2, Math.min(13.2, clampedZ))
      }

      const { height: groundHeight, onStairs, currentFloor } = getGroundHeight(clampedX, clampedZ, camera.position.y)
      
      const targetGroundLevel = groundHeight + cameraHeight

      camera.position.x = clampedX
      camera.position.z = clampedZ

      if (onStairs) {
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetGroundLevel, 0.35)
        velocity.current.y = 0
        canJump.current = true
      } else {
        velocity.current.y -= 9.8 * delta
        velocity.current.y = Math.max(velocity.current.y, -50)
        camera.position.y += velocity.current.y * delta

        if (camera.position.y < targetGroundLevel) {
          camera.position.y = targetGroundLevel
          velocity.current.y = 0
          canJump.current = true
        }
      }

      if (currentFloor !== lastFloorRef.current && onFloorChange) {
        lastFloorRef.current = currentFloor
        onFloorChange(currentFloor)
      }

      velocity.current.x *= 0.9
      velocity.current.z *= 0.9
    })

    if (onMobileRotate) {
      return null
    }

    return (
      <PointerLockControls
        ref={controlsRef}
        selector="canvas"
      />
    )
  }
)

FirstPersonControls.displayName = 'FirstPersonControls'

export default FirstPersonControls
