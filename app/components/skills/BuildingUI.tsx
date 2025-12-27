'use client'

import { Skill } from '@/data/skills'
import { ViewMode, MovementMode } from './Skills3DExperience'

interface BuildingUIProps {
  skills: Skill[]
  currentRoomIndex: number | null
  viewMode: ViewMode
  movementMode: MovementMode
  onExitRoom: () => void
  onToggleMovementMode: () => void
}

export default function BuildingUI({
  skills,
  currentRoomIndex,
  viewMode,
  movementMode,
  onExitRoom,
  onToggleMovementMode,
}: BuildingUIProps) {
  return null
}

