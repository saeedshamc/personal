'use client'

import { useState, useEffect } from 'react'
import MobileControls from './MobileControls'

interface MobileControlsWrapperProps {
  onMove: (direction: 'forward' | 'backward' | 'left' | 'right', active: boolean) => void
  onRotate: (deltaX: number, deltaY: number) => void
}

export default function MobileControlsWrapper({ onMove, onRotate }: MobileControlsWrapperProps) {
  const [isMobile, setIsMobile] = useState(false)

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

  if (!isMobile) return null

  return <MobileControls onMove={onMove} onRotate={onRotate} />
}

