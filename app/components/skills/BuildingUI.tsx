'use client'

import { Skill } from '@/data/skills'
import { ViewMode, MovementMode } from './Skills3DExperience'
import { motion, AnimatePresence } from 'framer-motion'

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
  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      {/* Back Button */}
      <div className="absolute top-8 left-8 pointer-events-auto">
        <a
          href="/"
          className="bg-dark-800/90 backdrop-blur-md border border-primary-500/30 rounded-lg px-4 py-2 text-primary-400 hover:text-primary-300 hover:border-primary-400 transition-all flex items-center gap-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Home
        </a>
      </div>

      {/* Room Info - When in Corridor */}
      <AnimatePresence>
        {viewMode === 'corridor' && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-1/2 transform -translate-x-1/2 pointer-events-auto"
          >
            <div className="bg-dark-800/90 backdrop-blur-md border border-primary-500/30 rounded-lg px-6 py-4 shadow-2xl text-center">
              <h2 className="text-2xl font-bold text-primary-400 mb-2">
                Skills Building
              </h2>
              <p className="text-gray-300 text-sm mb-2">
                Click on the screen to start walking
              </p>
              <p className="text-gray-400 text-xs">
                Use mouse to look around • WASD/Arrows to move • Hover doors to enter
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Room Info - When Inside Room */}
      <AnimatePresence>
        {viewMode === 'room' && currentRoomIndex !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute top-24 left-1/2 transform -translate-x-1/2 pointer-events-auto"
          >
            <div className="bg-dark-800/90 backdrop-blur-md border border-primary-500/30 rounded-lg px-6 py-4 shadow-2xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-primary-400">
                    {skills[currentRoomIndex].name}
                  </h2>
                  <p className="text-gray-400 text-sm">
                    Room {currentRoomIndex + 1} of {skills.length}
                  </p>
                </div>
                <button
                  onClick={onExitRoom}
                  className="px-4 py-2 bg-red-500/20 border border-red-500/50 text-red-400 rounded-lg hover:bg-red-500/30 transition-all"
                >
                  Exit Room
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skills List - Sidebar */}
      <div className="absolute top-32 right-8 pointer-events-auto max-h-[60vh] overflow-y-auto">
        <div className="bg-dark-800/90 backdrop-blur-md border border-primary-500/30 rounded-lg p-4">
          <h3 className="text-primary-400 font-bold mb-4 text-sm uppercase tracking-wider">
            All Rooms
          </h3>
          <div className="space-y-2">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className={`px-3 py-2 rounded-lg text-sm ${
                  index === currentRoomIndex
                    ? 'bg-primary-500/20 border-2 border-primary-500 text-primary-300'
                    : 'bg-dark-700/50 border-2 border-transparent text-gray-400'
                }`}
              >
                <div className="font-medium">{skill.name}</div>
                <div className="text-xs mt-1 opacity-70">{skill.category}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 pointer-events-auto">
        <div className="bg-dark-800/90 backdrop-blur-md border border-primary-500/30 rounded-lg px-6 py-3 shadow-2xl">
          <div className="flex items-center gap-4 text-sm text-gray-300">
            {viewMode === 'corridor' ? (
              <>
                <span>🖱️ Click: Lock Mouse & Look Around</span>
                <span>|</span>
                <span>⌨️ WASD/Arrows: Move</span>
                <span>|</span>
                <span>🚪 Hover Doors: Open & Enter</span>
                <span>|</span>
                <span>📍 {skills.length} Rooms</span>
              </>
            ) : (
              <>
                <span>🖱️ Mouse: Look Around</span>
                <span>|</span>
                <span>🚪 Click EXIT: Return to Corridor</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

