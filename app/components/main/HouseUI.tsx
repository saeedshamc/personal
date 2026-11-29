'use client'

import { useState } from 'react'
import { CameraMode, TimeOfDay } from './Main3DExperience'
import { Project } from '@/data/projects'
import { playClickSound } from '@/lib/audio'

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
  cameraMode: CameraMode
  onCameraModeChange: (mode: CameraMode) => void
  timeOfDay: TimeOfDay
  onTimeOfDayChange: (tod: TimeOfDay) => void
  onExitRoom: () => void
  onChangeFloor: (floor: number) => void
  selectedProject: Project | null
  onCloseProject: () => void
  showWorkstationModal: boolean
  onCloseWorkstation: () => void
  toastMessage: string | null
}

export default function HouseUI({
  sections,
  currentFloor,
  currentRoomIndex,
  viewMode,
  cameraMode,
  onCameraModeChange,
  timeOfDay,
  onTimeOfDayChange,
  onExitRoom,
  onChangeFloor,
  selectedProject,
  onCloseProject,
  showWorkstationModal,
  onCloseWorkstation,
  toastMessage,
}: HouseUIProps) {
  const [isDockCollapsed, setIsDockCollapsed] = useState(false)
  const [showHelpModal, setShowHelpModal] = useState(false)

  const getCurrentSectionName = () => {
    if (currentFloor === 0) return 'لابی ورودی و کافه'
    return sections[currentFloor - 1]?.name || ''
  }

  return (
    <>
      {/* ========================================================
          TOAST NOTIFICATION (Top Center)
         ======================================================== */}
      {toastMessage && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none transition-all duration-300">
          <div className="bg-slate-900/95 border border-sky-500/40 text-sky-200 px-5 py-2.5 rounded-full shadow-2xl text-sm font-medium flex items-center gap-2 backdrop-blur-md">
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* ========================================================
          TOP BAR (Minimal, Non-obstructive)
         ======================================================== */}
      <div className="fixed top-0 left-0 right-0 p-4 flex justify-between items-start pointer-events-none z-20">
        {/* Floor Indicator Card */}
        <div className="bg-slate-900/90 border border-slate-700/60 rounded-xl p-3.5 pointer-events-auto backdrop-blur-md shadow-xl min-w-[200px]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" />
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              موقعیت در برج
            </span>
          </div>
          <div className="text-xl font-bold text-white mt-1">
            {currentFloor === 0 ? 'طبقه همکف • لابی' : `طبقه ${currentFloor}`}
          </div>
          <div className="text-xs text-sky-400 font-medium mt-0.5">
            {getCurrentSectionName()}
          </div>
        </div>

        {/* Right Info & Help Action */}
        <div className="flex items-center gap-3 pointer-events-auto">
          <button
            onClick={() => {
              playClickSound()
              setShowHelpModal(true)
            }}
            className="bg-slate-900/90 hover:bg-slate-800 border border-slate-700/60 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white transition-all backdrop-blur-md shadow-lg flex items-center gap-1.5"
            title="راهنمای کلیدها و کنترل‌ها"
          >
            <span>راهنمای تعامل</span>
            <span className="bg-slate-800 text-sky-400 px-1.5 py-0.5 rounded text-[10px]">؟</span>
          </button>
        </div>
      </div>

      {/* ========================================================
          UNIFIED BOTTOM CONTROL DOCK (Zero Viewport Occlusion)
         ======================================================== */}
      <div
        className={`fixed left-1/2 -translate-x-1/2 z-30 transition-all duration-300 pointer-events-auto flex flex-col items-center ${
          isDockCollapsed ? 'bottom-0 translate-y-[calc(100%-28px)]' : 'bottom-4'
        }`}
        style={{ width: 'min(980px, 96vw)' }}
      >
        {/* Dock Collapse / Expand Handle */}
        <button
          onClick={() => {
            playClickSound()
            setIsDockCollapsed(!isDockCollapsed)
          }}
          className="bg-slate-900/95 hover:bg-slate-800 border border-slate-700/70 border-b-0 rounded-t-lg px-4 py-1 text-[11px] font-medium text-slate-400 hover:text-sky-300 transition-colors shadow-lg flex items-center gap-1"
        >
          <span>{isDockCollapsed ? '▴ نمایش نوار کنترل' : '▾ بستن نوار کنترل'}</span>
        </button>

        {/* Main Glassmorphic Dock Container */}
        <div className="w-full bg-slate-900/95 border border-slate-700/80 rounded-2xl p-3 shadow-2xl backdrop-blur-lg flex flex-wrap items-center justify-between gap-3">
          {/* 1. Camera View Presets */}
          <div className="flex items-center gap-1 bg-slate-950/70 p-1 rounded-xl border border-slate-800">
            <span className="text-[11px] text-slate-400 px-2 font-medium">دوربین:</span>
            {[
              { id: 'first-person', label: '🚶 اول‌شخص' },
              { id: 'orbit-exterior', label: '🏢 ماکت' },
              { id: 'orbit-floor', label: '🔍 طبقه' },
              { id: 'city-skyline', label: '🌆 افق' },
            ].map((cam) => {
              const active = cameraMode === cam.id
              return (
                <button
                  key={cam.id}
                  onClick={() => onCameraModeChange(cam.id as CameraMode)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    active
                      ? 'bg-sky-600 text-white shadow-md'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {cam.label}
                </button>
              )
            })}
          </div>

          {/* 2. Time of Day (Day/Sunset/Night/Auto) */}
          <div className="flex items-center gap-1 bg-slate-950/70 p-1 rounded-xl border border-slate-800">
            <span className="text-[11px] text-slate-400 px-2 font-medium">زمان:</span>
            {[
              { id: 'day', label: '☀️ روز' },
              { id: 'sunset', label: '🌅 غروب' },
              { id: 'night', label: '🌙 شب' },
              { id: 'auto', label: '⏱️ چرخه' },
            ].map((tod) => {
              const active = timeOfDay === tod.id
              return (
                <button
                  key={tod.id}
                  onClick={() => onTimeOfDayChange(tod.id as TimeOfDay)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    active
                      ? 'bg-amber-600 text-white shadow-md'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {tod.label}
                </button>
              )
            })}
          </div>

          {/* 3. Quick Floor Elevator */}
          <div className="flex items-center gap-1 bg-slate-950/70 p-1 rounded-xl border border-slate-800">
            <span className="text-[11px] text-slate-400 px-1 font-medium">طبقه:</span>
            <button
              onClick={() => onChangeFloor(0)}
              className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                currentFloor === 0
                  ? 'bg-sky-500 text-white ring-2 ring-sky-300'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
              title="همکف • لابی"
            >
              L
            </button>
            {sections.map((sec, idx) => {
              const fNum = idx + 1
              const active = currentFloor === fNum
              return (
                <button
                  key={sec.id}
                  onClick={() => onChangeFloor(fNum)}
                  className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                    active
                      ? 'bg-sky-500 text-white ring-2 ring-sky-300'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                  title={`طبقه ${fNum}: ${sec.name}`}
                >
                  {fNum}
                </button>
              )
            })}
          </div>

          {/* 4. Exit Room Button */}
          {viewMode === 'room' && (
            <button
              onClick={onExitRoom}
              className="bg-rose-600 hover:bg-rose-500 text-white px-3 py-1.5 rounded-xl text-xs font-medium transition-colors shadow-md"
            >
              خروج
            </button>
          )}
        </div>
      </div>

      {/* ========================================================
          PROJECT DETAILS MODAL
         ======================================================== */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <button
              onClick={onCloseProject}
              className="absolute top-4 left-4 text-slate-400 hover:text-white text-xl w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center"
            >
              ✕
            </button>

            <div className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
              پروژه برگزیده
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              {selectedProject.title}
            </h3>

            <p className="text-slate-300 text-sm leading-relaxed mb-5">
              {selectedProject.description}
            </p>

            <div className="mb-6">
              <div className="text-xs font-semibold text-slate-400 mb-2">تکنولوژی‌های استفاده شده:</div>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="bg-slate-800 text-sky-300 border border-slate-700 px-2.5 py-1 rounded-lg text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-2.5 rounded-xl text-center text-xs font-medium border border-slate-600 transition-colors"
                >
                  مشاهده در GitHub
                </a>
              )}
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 bg-sky-600 hover:bg-sky-500 text-white py-2.5 rounded-xl text-center text-xs font-medium transition-colors"
                >
                  مشاهده نسخه زنده
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          DEVELOPER WORKSTATION / BIO MODAL
         ======================================================== */}
      {showWorkstationModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <button
              onClick={onCloseWorkstation}
              className="absolute top-4 left-4 text-slate-400 hover:text-white text-xl w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center"
            >
              ✕
            </button>

            <div className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
              ایستگاه کاری مهندس سعید شمس
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Software Engineer & Creative Technologist
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              من یک مهندس نرم‌افزار متعهد و علاقه‌مند به توسعه راهکارهای پیشرفته وب، معماری مقیاس‌پذیر و تجربیات سه‌بعدی مدرن هستم.
            </p>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-sky-300 mb-5 leading-relaxed">
              <div>&gt; Stack: Next.js, React, TypeScript, Three.js, Node.js</div>
              <div>&gt; Philosophy: Clean Code, Performance, Seamless UX</div>
              <div>&gt; Location: Remote / On-Site</div>
              <div>&gt; Email: shamssaeed2025@gmail.com</div>
            </div>

            <button
              onClick={onCloseWorkstation}
              className="w-full bg-sky-600 hover:bg-sky-500 text-white py-2.5 rounded-xl text-center text-xs font-medium transition-colors"
            >
              بستن و ادامه گشت‌وگذار در ساختمان
            </button>
          </div>
        </div>
      )}

      {/* ========================================================
          HELP & CONTROLS MODAL
         ======================================================== */}
      {showHelpModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 shadow-2xl relative text-right">
            <button
              onClick={() => setShowHelpModal(false)}
              className="absolute top-4 left-4 text-slate-400 hover:text-white text-xl w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center"
            >
              ✕
            </button>

            <h3 className="text-xl font-bold text-white mb-4">
              راهنمای حرکت و تعامل در برج
            </h3>

            <div className="space-y-3 text-xs text-slate-300 leading-relaxed mb-6">
              <div className="flex items-center justify-between bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50">
                <span>کلیدهای <span className="text-sky-400 font-bold">W, A, S, D</span> یا کلیدهای جهت‌نما</span>
                <span className="text-slate-400">حرکت با انیمیشن طبیعی راه رفتن</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50">
                <span><span className="text-sky-400 font-bold">کلیک چپ ماوس</span> روی صفحه</span>
                <span className="text-slate-400">قفل دوربین و نگاه کردن به اطراف</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50">
                <span>دکمه‌های <span className="text-amber-400 font-bold">زمان (روز/غروب/شب/چرخه)</span></span>
                <span className="text-slate-400">تغییر پویای نورپردازی محیط</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50">
                <span>کلید <span className="text-sky-400 font-bold">Space</span></span>
                <span className="text-slate-400">پرش و بالا رفتن از پله‌ها</span>
              </div>
            </div>

            <button
              onClick={() => setShowHelpModal(false)}
              className="w-full bg-sky-600 hover:bg-sky-500 text-white py-2.5 rounded-xl text-center text-xs font-medium transition-colors"
            >
              متوجه شدم
            </button>
          </div>
        </div>
      )}
    </>
  )
}
