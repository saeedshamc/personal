'use client'

import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PointerLockControls } from '@react-three/drei'
import * as THREE from 'three'

export default function FirstPersonControls() {
  const { camera } = useThree()
  const moveForward = useRef(false)
  const moveBackward = useRef(false)
  const moveLeft = useRef(false)
  const moveRight = useRef(false)
  const canJump = useRef(false)
  const velocity = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())
  const controlsRef = useRef<any>(null)

  // Camera settings
  const cameraHeight = 1.6 // Eye level height
  const moveSpeed = 8.0 // Movement speed
  const jumpVelocity = 4.0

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
    if (!controlsRef.current || !controlsRef.current.isLocked) return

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

  return (
    <PointerLockControls
      ref={controlsRef}
      selector="canvas"
    />
  )
}

