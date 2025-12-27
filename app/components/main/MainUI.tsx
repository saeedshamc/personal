'use client'

import { ViewMode } from './Main3DExperience'

interface Section {
  id: string
  name: string
  category: string
}

interface MainUIProps {
  sections: Section[]
  currentRoomIndex: number | null
  viewMode: ViewMode
  onExitRoom: () => void
}

export default function MainUI({
  sections,
  currentRoomIndex,
  viewMode,
  onExitRoom,
}: MainUIProps) {
  return null
}

