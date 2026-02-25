'use client'

import { useState } from 'react'

interface Section {
  id: string
  name: string
  category: string
}

interface HouseUIProps {
  sections: Section[]
  currentFloor: number
  currentRoomIndex: number | null
  viewMode: 'corridor' | 'room'
  onExitRoom: () => void
  onChangeFloor: (floor: number) => void
}

export default function HouseUI({
  sections,
  currentFloor,
  currentRoomIndex,
  viewMode,
  onExitRoom,
  onChangeFloor,
}: HouseUIProps) {
  const [showFloorMenu, setShowFloorMenu] = useState(false)

  const getCurrentSectionName = () => {
    if (currentFloor === 0) return 'لابی'
    return sections[currentFloor - 1]?.name || ''
  }

  return (
    <>
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start pointer-events-none z-10">
        {/* Floor Indicator */}
        <div className="bg-gray-900/80 backdrop-blur-md border border-blue-500/30 rounded-lg p-4 pointer-events-auto">
          <div className="text-blue-400 text-sm mb-1">طبقه فعلی</div>
          <div className="text-white text-2xl font-bold">
            {currentFloor === 0 ? 'لابی' : `طبقه ${currentFloor}`}
          </div>
          <div className="text-gray-400 text-sm mt-1">
            {getCurrentSectionName()}
          </div>
        </div>

        {/* Floor Navigation */}
        <div className="relative pointer-events-auto">
          <button
            onClick={() => setShowFloorMenu(!showFloorMenu)}
            className="bg-gray-900/80 backdrop-blur-md border border-blue-500/30 rounded-lg px-4 py-2 text-white hover:bg-gray-800/80 transition-colors"
          >
            انتخاب طبقه ▼
          </button>

          {showFloorMenu && (
            <div className="absolute top-full right-0 mt-2 bg-gray-900/95 backdrop-blur-md border border-blue-500/30 rounded-lg overflow-hidden min-w-[200px]">
              {/* Lobby */}
              <button
                onClick={() => {
                  onChangeFloor(0)
                  setShowFloorMenu(false)
                }}
                className={`w-full px-4 py-3 text-right hover:bg-blue-600/20 transition-colors ${
                  currentFloor === 0 ? 'bg-blue-600/30 text-blue-400' : 'text-white'
                }`}
              >
                <div className="font-medium">لابی</div>
                <div className="text-sm text-gray-400">ورودی اصلی</div>
              </button>

              {/* Section Floors */}
              {sections.map((section, index) => (
                <button
                  key={section.id}
                  onClick={() => {
                    onChangeFloor(index + 1)
                    setShowFloorMenu(false)
                  }}
                  className={`w-full px-4 py-3 text-right hover:bg-blue-600/20 transition-colors border-t border-gray-700/50 ${
                    currentFloor === index + 1 ? 'bg-blue-600/30 text-blue-400' : 'text-white'
                  }`}
                >
                  <div className="font-medium">طبقه {index + 1}</div>
                  <div className="text-sm text-gray-400">{section.name}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floor Quick Navigation - Right Side */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 pointer-events-auto z-10">
        {/* Lobby */}
        <button
          onClick={() => onChangeFloor(0)}
          className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all ${
            currentFloor === 0
              ? 'bg-blue-600 text-white scale-110'
              : 'bg-gray-900/80 text-gray-400 hover:bg-gray-800/80 hover:text-white'
          } backdrop-blur-md border border-blue-500/30`}
          title="لابی"
        >
          L
        </button>

        {/* Section Floors */}
        {sections.map((section, index) => (
          <button
            key={section.id}
            onClick={() => onChangeFloor(index + 1)}
            className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all ${
              currentFloor === index + 1
                ? 'bg-blue-600 text-white scale-110'
                : 'bg-gray-900/80 text-gray-400 hover:bg-gray-800/80 hover:text-white'
            } backdrop-blur-md border border-blue-500/30`}
            title={section.name}
          >
            {index + 1}
          </button>
        ))}
      </div>

      {/* Bottom Instructions */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none z-10">
        <div className="bg-gray-900/80 backdrop-blur-md border border-blue-500/30 rounded-lg px-6 py-3 text-center">
          <div className="text-gray-400 text-sm">
            {viewMode === 'corridor' ? (
              <>
                <span className="text-blue-400">WASD</span> برای حرکت • 
                <span className="text-blue-400 mr-2"> ماوس</span> برای نگاه کردن • 
                <span className="text-blue-400 mr-2"> کلیک</span> برای قفل کردن
              </>
            ) : (
              <>
                <span className="text-blue-400">ماوس</span> برای چرخش • 
                <span className="text-blue-400 mr-2"> اسکرول</span> برای زوم
              </>
            )}
          </div>
        </div>
      </div>

      {/* Room Exit Button */}
      {viewMode === 'room' && currentRoomIndex !== null && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 pointer-events-auto z-10">
          <button
            onClick={onExitRoom}
            className="bg-red-600/80 hover:bg-red-500/80 backdrop-blur-md border border-red-500/50 rounded-lg px-6 py-3 text-white font-medium transition-colors"
          >
            خروج از سالن
          </button>
        </div>
      )}

      {/* Current Room Info */}
      {viewMode === 'room' && currentRoomIndex !== null && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none z-10">
          <div className="bg-gray-900/80 backdrop-blur-md border border-blue-500/30 rounded-lg px-6 py-3 text-center">
            <div className="text-blue-400 text-lg font-bold">
              {sections[currentRoomIndex]?.name}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
