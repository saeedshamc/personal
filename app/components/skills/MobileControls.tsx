'use client'

import { useState, useEffect, useRef } from 'react'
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

  const handleJoystickStart = (e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault()
    if (joystickRef.current) {
      const rect = joystickRef.current.getBoundingClientRect()
      joystickCenterRef.current = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      }
      setIsJoystickActive(true)
      updateJoystick(e)
    }
  }

  const handleJoystickMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isJoystickActive) return
    e.preventDefault()
    updateJoystick(e)
  }

  const handleJoystickEnd = () => {
    setIsJoystickActive(false)
    setJoystickPosition({ x: 0, y: 0 })
    onRotate(0, 0)
  }

  const updateJoystick = (e: React.TouchEvent | React.MouseEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY

    const deltaX = clientX - joystickCenterRef.current.x
    const deltaY = clientY - joystickCenterRef.current.y

    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
    const maxDistance = 40 // محدودیت بیشتر برای joystick (مثل موس)

    let normalizedX = 0
    let normalizedY = 0

    if (distance > maxDistance) {
      // محدود کردن به دایره - مثل محدودیت موس
      const angle = Math.atan2(deltaY, deltaX)
      normalizedX = Math.cos(angle) * maxDistance
      normalizedY = Math.sin(angle) * maxDistance
      setJoystickPosition({ x: normalizedX, y: normalizedY })
    } else {
      normalizedX = deltaX
      normalizedY = deltaY
      setJoystickPosition({ x: deltaX, y: deltaY })
    }

    // نرمالایز کردن به -1 تا 1 (مثل حرکت موس)
    const normalizedDeltaX = normalizedX / maxDistance
    const normalizedDeltaY = normalizedY / maxDistance

    // اعمال چرخش: deltaX برای چرخش افقی (چپ/راست)، deltaY برای چرخش عمودی (بالا/پایین)
    // سرعت چرخش به اندازه اولیه (با محدودیت‌های کنترلی)
    const rotationSpeed = 8.0 // سرعت اولیه با محدودیت‌های کنترلی
    onRotate(normalizedDeltaX * rotationSpeed, normalizedDeltaY * rotationSpeed)
  }

  return (
    <>
      {/* Joystick for camera rotation - Bottom Left */}
      <div className="absolute bottom-24 left-6 pointer-events-auto">
        <div
          ref={joystickRef}
          className="relative w-24 h-24 rounded-full bg-dark-800/80 backdrop-blur-md border-2 border-primary-500/50"
          onTouchStart={handleJoystickStart}
          onTouchMove={handleJoystickMove}
          onTouchEnd={handleJoystickEnd}
          onMouseDown={handleJoystickStart}
          onMouseMove={handleJoystickMove}
          onMouseUp={handleJoystickEnd}
          onMouseLeave={handleJoystickEnd}
        >
          {/* Joystick Handle */}
          <motion.div
            className="absolute w-12 h-12 rounded-full bg-primary-500/80 border-2 border-primary-400"
            style={{
              left: '50%',
              top: '50%',
              x: joystickPosition.x - 24,
              y: joystickPosition.y - 24,
            }}
            animate={{
              scale: isJoystickActive ? 1.2 : 1,
            }}
          />
          {/* Center dot */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary-400/50" />
        </div>
      </div>

      {/* Movement Buttons - Bottom Right */}
      <div className="absolute bottom-24 right-6 pointer-events-auto">
        <div className="relative w-32 h-32">
          {/* Forward Button */}
          <motion.button
            className="absolute top-0 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-lg bg-dark-800/80 backdrop-blur-md border-2 border-primary-500/50 text-primary-400 flex items-center justify-center"
            whileTap={{ scale: 0.9 }}
            onTouchStart={() => onMove('forward', true)}
            onTouchEnd={() => onMove('forward', false)}
            onMouseDown={() => onMove('forward', true)}
            onMouseUp={() => onMove('forward', false)}
            onMouseLeave={() => onMove('forward', false)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </motion.button>

          {/* Backward Button */}
          <motion.button
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-lg bg-dark-800/80 backdrop-blur-md border-2 border-primary-500/50 text-primary-400 flex items-center justify-center"
            whileTap={{ scale: 0.9 }}
            onTouchStart={() => onMove('backward', true)}
            onTouchEnd={() => onMove('backward', false)}
            onMouseDown={() => onMove('backward', true)}
            onMouseUp={() => onMove('backward', false)}
            onMouseLeave={() => onMove('backward', false)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.button>

          {/* Left Button */}
          <motion.button
            className="absolute left-0 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-lg bg-dark-800/80 backdrop-blur-md border-2 border-primary-500/50 text-primary-400 flex items-center justify-center"
            whileTap={{ scale: 0.9 }}
            onTouchStart={() => onMove('left', true)}
            onTouchEnd={() => onMove('left', false)}
            onMouseDown={() => onMove('left', true)}
            onMouseUp={() => onMove('left', false)}
            onMouseLeave={() => onMove('left', false)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </motion.button>

          {/* Right Button */}
          <motion.button
            className="absolute right-0 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-lg bg-dark-800/80 backdrop-blur-md border-2 border-primary-500/50 text-primary-400 flex items-center justify-center"
            whileTap={{ scale: 0.9 }}
            onTouchStart={() => onMove('right', true)}
            onTouchEnd={() => onMove('right', false)}
            onMouseDown={() => onMove('right', true)}
            onMouseUp={() => onMove('right', false)}
            onMouseLeave={() => onMove('right', false)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>
      </div>
    </>
  )
}

