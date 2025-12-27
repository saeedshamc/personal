'use client'

import { useRef, useEffect, useImperativeHandle, forwardRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PointerLockControls } from '@react-three/drei'
import * as THREE from 'three'

interface FirstPersonControlsProps {
  onMobileMove?: (direction: 'forward' | 'backward' | 'left' | 'right', active: boolean) => void
  onMobileRotate?: (deltaX: number, deltaY: number) => void
}

export interface FirstPersonControlsRef {
  handleMobileMove: (direction: 'forward' | 'backward' | 'left' | 'right', active: boolean) => void
  handleMobileRotate: (deltaX: number, deltaY: number) => void
}

const FirstPersonControls = forwardRef<FirstPersonControlsRef, FirstPersonControlsProps>(
  ({ onMobileMove, onMobileRotate }, ref) => {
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

    // Camera settings
    const cameraHeight = 1.6 // Eye level height
    const moveSpeed = 8.0 // Movement speed
    const jumpVelocity = 4.0
    const rotationSpeed = 0.0055 // سرعت اولیه چرخش (با محدودیت‌های کنترلی)

    // Expose handlers via ref
    useImperativeHandle(ref, () => ({
      handleMobileMove: (direction: 'forward' | 'backward' | 'left' | 'right', active: boolean) => {
        switch (direction) {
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
      // Handle mobile rotation - محدود و دقیق مثل موس
      if (mobileRotationRef.current.x !== 0 || mobileRotationRef.current.y !== 0) {
        const euler = new THREE.Euler().setFromQuaternion(camera.quaternion)
        
        // چرخش افقی (چپ/راست) - deltaX
        euler.y -= mobileRotationRef.current.x * rotationSpeed
        
        // چرخش عمودی (بالا/پایین) - deltaY
        euler.x -= mobileRotationRef.current.y * rotationSpeed
        
        // محدود کردن چرخش عمودی (مثل موس)
        euler.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, euler.x))
        
        camera.quaternion.setFromEuler(euler)
        
        // Reset rotation smoothly
        mobileRotationRef.current.x *= 0.85
        mobileRotationRef.current.y *= 0.85
      }

      // For desktop: only move when pointer is locked
      // For mobile: always allow movement
      const isMobile = onMobileRotate !== undefined
      if (controlsRef.current && !controlsRef.current.isLocked && !isMobile) return

      // Get camera direction
      const euler = new THREE.Euler(0, 0, 0, 'YXZ')
      euler.setFromQuaternion(camera.quaternion)

      // Reset direction vector
      direction.current.set(0, 0, 0)

      // Calculate movement direction based on camera orientation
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

      // Normalize direction
      direction.current.normalize()

      // Apply camera rotation to movement direction
      const moveVector = new THREE.Vector3()
      moveVector.set(
        direction.current.x,
        0,
        direction.current.z
      )
      moveVector.applyQuaternion(camera.quaternion)
      moveVector.y = 0 // Keep movement on horizontal plane

      // Apply movement
      velocity.current.x = moveVector.x * moveSpeed
      velocity.current.z = moveVector.z * moveSpeed

      // Gravity
      velocity.current.y -= 9.8 * delta // gravity
      velocity.current.y = Math.max(velocity.current.y, -50) // terminal velocity

      // Update camera position
      camera.position.x += velocity.current.x * delta
      camera.position.y += velocity.current.y * delta
      camera.position.z += velocity.current.z * delta

      // Keep camera at eye level (simple ground collision)
      if (camera.position.y < cameraHeight) {
        camera.position.y = cameraHeight
        velocity.current.y = 0
        canJump.current = true
      }

      // Damping
      velocity.current.x *= 0.9
      velocity.current.z *= 0.9
    })

    // Only show PointerLockControls on desktop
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
