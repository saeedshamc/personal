'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'

interface MobileControlsProps {
  onMove: (direction: 'forward' | 'backward' | 'left' | 'right', active: boolean) => void
  onRotate: (deltaX: number, deltaY: number) => void
}

export default function MobileControls({ onMove, onRotate }: MobileControlsProps) {
  const [isJoystickActive, setIsJoystickActive] = useState(false)
  const [joystickPosition, setJoystickPosition] = useState({ x: 0, y: 0 })
  const joystickRef = useRef<HTMLDivElement>(null)
  const joystickCenterRef = useRef({ x: 0, y: 0 })
  
  // Refs for movement buttons
  const forwardRef = useRef<HTMLButtonElement>(null)
  const backwardRef = useRef<HTMLButtonElement>(null)
  const leftRef = useRef<HTMLButtonElement>(null)
  const rightRef = useRef<HTMLButtonElement>(null)
  const movementContainerRef = useRef<HTMLDivElement>(null)
  
  // Track active buttons
  const activeButtonsRef = useRef<Set<string>>(new Set())

  const updateJoystick = useCallback((e: TouchEvent | MouseEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY

    const deltaX = clientX - joystickCenterRef.current.x
    const deltaY = clientY - joystickCenterRef.current.y

    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
    const maxDistance = 40

    let normalizedX = 0
    let normalizedY = 0

    if (distance > maxDistance) {
      const angle = Math.atan2(deltaY, deltaX)
      normalizedX = Math.cos(angle) * maxDistance
      normalizedY = Math.sin(angle) * maxDistance
      setJoystickPosition({ x: normalizedX, y: normalizedY })
    } else {
      normalizedX = deltaX
      normalizedY = deltaY
      setJoystickPosition({ x: deltaX, y: deltaY })
    }

    const normalizedDeltaX = normalizedX / maxDistance
    const normalizedDeltaY = normalizedY / maxDistance
    const rotationSpeed = 8.0
    onRotate(normalizedDeltaX * rotationSpeed, normalizedDeltaY * rotationSpeed)
  }, [onRotate])

  const handleJoystickStart = useCallback((e: TouchEvent | MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (joystickRef.current) {
      const rect = joystickRef.current.getBoundingClientRect()
      joystickCenterRef.current = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      }
      setIsJoystickActive(true)
      updateJoystick(e)
    }
  }, [updateJoystick])

  const handleJoystickMove = useCallback((e: TouchEvent | MouseEvent) => {
    if (!isJoystickActive) return
    e.preventDefault()
    e.stopPropagation()
    updateJoystick(e)
  }, [isJoystickActive, updateJoystick])

  const handleJoystickEnd = useCallback((e?: TouchEvent | MouseEvent) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    setIsJoystickActive(false)
    setJoystickPosition({ x: 0, y: 0 })
    onRotate(0, 0)
  }, [onRotate])

  // Handle button press/release
  const handleButtonStart = useCallback((direction: 'forward' | 'backward' | 'left' | 'right', e: TouchEvent | MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!activeButtonsRef.current.has(direction)) {
      activeButtonsRef.current.add(direction)
      onMove(direction, true)
    }
  }, [onMove])

  const handleButtonEnd = useCallback((direction: 'forward' | 'backward' | 'left' | 'right', e?: TouchEvent | MouseEvent) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    if (activeButtonsRef.current.has(direction)) {
      activeButtonsRef.current.delete(direction)
      onMove(direction, false)
    }
  }, [onMove])

  // Setup joystick event listeners
  useEffect(() => {
    const joystick = joystickRef.current
    if (!joystick) return

    const handleTouchStart = (e: TouchEvent) => handleJoystickStart(e)
    const handleTouchMove = (e: TouchEvent) => handleJoystickMove(e)
    const handleTouchEnd = (e: TouchEvent) => handleJoystickEnd(e)
    const handleMouseDown = (e: MouseEvent) => handleJoystickStart(e)
    const handleMouseMove = (e: MouseEvent) => handleJoystickMove(e)
    const handleMouseUp = (e: MouseEvent) => handleJoystickEnd(e)

    joystick.addEventListener('touchstart', handleTouchStart, { passive: false })
    joystick.addEventListener('touchmove', handleTouchMove, { passive: false })
    joystick.addEventListener('touchend', handleTouchEnd, { passive: false })
    joystick.addEventListener('touchcancel', handleTouchEnd, { passive: false })
    joystick.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)

    return () => {
      joystick.removeEventListener('touchstart', handleTouchStart)
      joystick.removeEventListener('touchmove', handleTouchMove)
      joystick.removeEventListener('touchend', handleTouchEnd)
      joystick.removeEventListener('touchcancel', handleTouchEnd)
      joystick.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [handleJoystickStart, handleJoystickMove, handleJoystickEnd])

  // Setup button event listeners
  useEffect(() => {
    const setupButton = (
      ref: React.RefObject<HTMLButtonElement>,
      direction: 'forward' | 'backward' | 'left' | 'right'
    ) => {
      const button = ref.current
      if (!button) return

      const handleTouchStart = (e: TouchEvent) => handleButtonStart(direction, e)
      const handleTouchEnd = (e: TouchEvent) => handleButtonEnd(direction, e)
      const handleMouseDown = (e: MouseEvent) => handleButtonStart(direction, e)
      const handleMouseUp = (e: MouseEvent) => handleButtonEnd(direction, e)

      button.addEventListener('touchstart', handleTouchStart, { passive: false })
      button.addEventListener('touchend', handleTouchEnd, { passive: false })
      button.addEventListener('touchcancel', handleTouchEnd, { passive: false })
      button.addEventListener('mousedown', handleMouseDown)
      button.addEventListener('mouseup', handleMouseUp)
      button.addEventListener('mouseleave', handleMouseUp)

      return () => {
        button.removeEventListener('touchstart', handleTouchStart)
        button.removeEventListener('touchend', handleTouchEnd)
        button.removeEventListener('touchcancel', handleTouchEnd)
        button.removeEventListener('mousedown', handleMouseDown)
        button.removeEventListener('mouseup', handleMouseUp)
        button.removeEventListener('mouseleave', handleMouseUp)
      }
    }

    const cleanup1 = setupButton(forwardRef, 'forward')
    const cleanup2 = setupButton(backwardRef, 'backward')
    const cleanup3 = setupButton(leftRef, 'left')
    const cleanup4 = setupButton(rightRef, 'right')

    const activeButtons = activeButtonsRef.current

    return () => {
      cleanup1?.()
      cleanup2?.()
      cleanup3?.()
      cleanup4?.()
      // Cleanup all active buttons
      activeButtons.forEach(direction => {
        onMove(direction as 'forward' | 'backward' | 'left' | 'right', false)
      })
      activeButtons.clear()
    }
  }, [handleButtonStart, handleButtonEnd, onMove])

  // Fixed dimensions
  const movementBoxSize = 160 // 160px x 160px square box for movement buttons
  const buttonSize = 48 // 48px buttons
  const joystickSize = 96 // 96px joystick
  const padding = 20 // 20px padding from screen edges

  return (
    <>
      {/* Joystick for camera rotation - Bottom Left */}
      <div
        className="pointer-events-auto"
        style={{
          position: 'fixed',
          left: `${padding}px`,
          bottom: `${padding}px`,
          width: `${joystickSize}px`,
          height: `${joystickSize}px`,
          touchAction: 'none',
          userSelect: 'none',
          zIndex: 1000,
          WebkitUserSelect: 'none',
          WebkitTouchCallout: 'none',
        }}
      >
        <div
          ref={joystickRef}
          className="relative w-full h-full rounded-full backdrop-blur-md"
          style={{
            backgroundColor: 'rgba(30, 41, 59, 0.95)',
            border: '2px solid rgba(59, 130, 246, 0.8)',
            boxShadow: '0 0 20px rgba(59, 130, 246, 0.4), inset 0 0 15px rgba(59, 130, 246, 0.1)',
            touchAction: 'none',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            WebkitTouchCallout: 'none',
            width: '100%',
            height: '100%',
          }}
        >
          {/* Joystick Handle */}
          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{
              left: '50%',
              top: '50%',
              width: `${joystickSize / 2}px`,
              height: `${joystickSize / 2}px`,
              backgroundColor: 'rgba(59, 130, 246, 0.9)',
              border: '2px solid rgba(96, 165, 250, 1)',
              boxShadow: '0 0 15px rgba(59, 130, 246, 0.6), inset 0 0 10px rgba(96, 165, 250, 0.3)',
              x: joystickPosition.x - joystickSize / 4,
              y: joystickPosition.y - joystickSize / 4,
            }}
            animate={{
              scale: isJoystickActive ? 1.2 : 1,
              boxShadow: isJoystickActive 
                ? '0 0 25px rgba(59, 130, 246, 0.8), inset 0 0 15px rgba(96, 165, 250, 0.4)'
                : '0 0 15px rgba(59, 130, 246, 0.6), inset 0 0 10px rgba(96, 165, 250, 0.3)',
            }}
          />
          {/* Center dot */}
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              left: '50%',
              top: '50%',
              width: '8px',
              height: '8px',
              backgroundColor: 'rgba(96, 165, 250, 0.8)',
              boxShadow: '0 0 8px rgba(96, 165, 250, 0.6)',
              transform: 'translate(-50%, -50%)',
            }}
          />
        </div>
      </div>

      {/* Movement Buttons Container - Bottom Right */}
      <div
        ref={movementContainerRef}
        className="pointer-events-auto"
        style={{
          position: 'fixed',
          right: `${padding}px`,
          bottom: `${padding}px`,
          width: `${movementBoxSize}px`,
          height: `${movementBoxSize}px`,
          touchAction: 'none',
          userSelect: 'none',
          zIndex: 1000,
          WebkitUserSelect: 'none',
          WebkitTouchCallout: 'none',
        }}
      >
        {/* Forward Button - Top Center */}
        <motion.button
          ref={forwardRef}
          className="absolute rounded-lg backdrop-blur-md flex items-center justify-center"
          style={{
            top: '0px',
            left: '50%',
            marginLeft: `-${buttonSize / 2}px`,
            width: `${buttonSize}px`,
            height: `${buttonSize}px`,
            backgroundColor: 'rgba(30, 41, 59, 0.95)',
            border: '2px solid rgba(59, 130, 246, 0.8)',
            color: '#60a5fa',
            boxShadow: '0 0 15px rgba(59, 130, 246, 0.4), inset 0 0 10px rgba(59, 130, 246, 0.1)',
            touchAction: 'none',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            WebkitTouchCallout: 'none',
          }}
          whileTap={{ scale: 0.9, boxShadow: '0 0 20px rgba(59, 130, 246, 0.6), inset 0 0 15px rgba(59, 130, 246, 0.2)' }}
          whileHover={{ boxShadow: '0 0 20px rgba(59, 130, 246, 0.6), inset 0 0 15px rgba(59, 130, 246, 0.2)' }}
        >
          <svg
            className="pointer-events-none"
            style={{ width: '24px', height: '24px' }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
          </svg>
        </motion.button>

        {/* Backward Button - Bottom Center */}
        <motion.button
          ref={backwardRef}
          className="absolute rounded-lg backdrop-blur-md flex items-center justify-center"
          style={{
            bottom: '0px',
            left: '50%',
            marginLeft: `-${buttonSize / 2}px`,
            width: `${buttonSize}px`,
            height: `${buttonSize}px`,
            backgroundColor: 'rgba(30, 41, 59, 0.95)',
            border: '2px solid rgba(59, 130, 246, 0.8)',
            color: '#60a5fa',
            boxShadow: '0 0 15px rgba(59, 130, 246, 0.4), inset 0 0 10px rgba(59, 130, 246, 0.1)',
            touchAction: 'none',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            WebkitTouchCallout: 'none',
          }}
          whileTap={{ scale: 0.9, boxShadow: '0 0 20px rgba(59, 130, 246, 0.6), inset 0 0 15px rgba(59, 130, 246, 0.2)' }}
          whileHover={{ boxShadow: '0 0 20px rgba(59, 130, 246, 0.6), inset 0 0 15px rgba(59, 130, 246, 0.2)' }}
        >
          <svg
            className="pointer-events-none"
            style={{ width: '24px', height: '24px' }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.button>

        {/* Left Button - Left Center */}
        <motion.button
          ref={leftRef}
          className="absolute rounded-lg backdrop-blur-md flex items-center justify-center"
          style={{
            left: '0px',
            top: '50%',
            marginTop: `-${buttonSize / 2}px`,
            width: `${buttonSize}px`,
            height: `${buttonSize}px`,
            backgroundColor: 'rgba(30, 41, 59, 0.95)',
            border: '2px solid rgba(59, 130, 246, 0.8)',
            color: '#60a5fa',
            boxShadow: '0 0 15px rgba(59, 130, 246, 0.4), inset 0 0 10px rgba(59, 130, 246, 0.1)',
            touchAction: 'none',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            WebkitTouchCallout: 'none',
          }}
          whileTap={{ scale: 0.9, boxShadow: '0 0 20px rgba(59, 130, 246, 0.6), inset 0 0 15px rgba(59, 130, 246, 0.2)' }}
          whileHover={{ boxShadow: '0 0 20px rgba(59, 130, 246, 0.6), inset 0 0 15px rgba(59, 130, 246, 0.2)' }}
        >
          <svg
            className="pointer-events-none"
            style={{ width: '24px', height: '24px' }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </motion.button>

        {/* Right Button - Right Center */}
        <motion.button
          ref={rightRef}
          className="absolute rounded-lg backdrop-blur-md flex items-center justify-center"
          style={{
            right: '0px',
            top: '50%',
            marginTop: `-${buttonSize / 2}px`,
            width: `${buttonSize}px`,
            height: `${buttonSize}px`,
            backgroundColor: 'rgba(30, 41, 59, 0.95)',
            border: '2px solid rgba(59, 130, 246, 0.8)',
            color: '#60a5fa',
            boxShadow: '0 0 15px rgba(59, 130, 246, 0.4), inset 0 0 10px rgba(59, 130, 246, 0.1)',
            touchAction: 'none',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            WebkitTouchCallout: 'none',
          }}
          whileTap={{ scale: 0.9, boxShadow: '0 0 20px rgba(59, 130, 246, 0.6), inset 0 0 15px rgba(59, 130, 246, 0.2)' }}
          whileHover={{ boxShadow: '0 0 20px rgba(59, 130, 246, 0.6), inset 0 0 15px rgba(59, 130, 246, 0.2)' }}
        >
          <svg
            className="pointer-events-none"
            style={{ width: '24px', height: '24px' }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </motion.button>
      </div>
    </>
  )
}
