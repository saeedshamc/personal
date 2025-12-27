'use client'

import { useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { skills } from '@/data/skills'

interface SkillsCameraControllerProps {
  isInSkillsRoom: boolean
  skillViewMode: 'corridor' | 'room'
}

export default function SkillsCameraController({
  isInSkillsRoom,
  skillViewMode,
}: SkillsCameraControllerProps) {
  const { camera } = useThree()
  const hasInitialized = useRef(false)

  useEffect(() => {
    if (isInSkillsRoom && skillViewMode === 'corridor' && !hasInitialized.current) {
      // وقتی وارد راهروی Skills می‌شویم، دوربین را به ابتدای راهروی Skills منتقل کن
      // راهروی Skills از startZ = -length / 2 شروع می‌شود
      const corridorLength = skills.length * 3
      const startZ = -corridorLength / 2
      
      // دوربین را در ابتدای راهروی Skills قرار بده (رو به جلو)
      camera.position.set(0, 1.6, startZ + 1) // کمی جلوتر از startZ برای بهتر دیدن
      camera.rotation.set(0, 0, 0) // رو به جلو (رو به مثبت Z)
      hasInitialized.current = true
    } else if (!isInSkillsRoom) {
      hasInitialized.current = false
    }
  }, [isInSkillsRoom, skillViewMode, camera])

  return null
}

