'use client'

import { createContext, useContext, useMemo } from 'react'

const FLOOR_HEIGHT = 5
const STAIR_COUNT = 12
const STAIR_DEPTH = 0.4
const STAIR_WIDTH = 2

export interface StaircaseData {
  position: [number, number, number]
  fromFloor: number
  toFloor: number
}

interface StaircaseCollisionContextType {
  staircases: StaircaseData[]
  getGroundHeight: (x: number, z: number) => number
  isOnStaircase: (x: number, z: number) => { onStairs: boolean; floor: number; staircase: StaircaseData | null }
}

const StaircaseCollisionContext = createContext<StaircaseCollisionContextType>({
  staircases: [],
  getGroundHeight: () => 0,
  isOnStaircase: () => ({ onStairs: false, floor: 0, staircase: null }),
})

export function useStaircaseCollision() {
  return useContext(StaircaseCollisionContext)
}

interface StaircaseCollisionProviderProps {
  children: React.ReactNode
  staircases: StaircaseData[]
  totalFloors: number
}

export function StaircaseCollisionProvider({
  children,
  staircases,
  totalFloors,
}: StaircaseCollisionProviderProps) {
  const value = useMemo(() => {
    const getGroundHeight = (x: number, z: number): number => {
      for (const staircase of staircases) {
        const [sx, sy, sz] = staircase.position
        
        const localX = x - sx
        const localZ = z - sz
        
        const rotatedX = -localZ
        const rotatedZ = localX
        
        const stairLength = STAIR_COUNT * STAIR_DEPTH
        const halfWidth = STAIR_WIDTH / 2
        
        if (
          rotatedX >= -halfWidth - 0.5 &&
          rotatedX <= halfWidth + 0.5 &&
          rotatedZ >= -0.5 &&
          rotatedZ <= stairLength + 0.5
        ) {
          const progress = Math.max(0, Math.min(1, rotatedZ / stairLength))
          const stairHeight = sy + progress * FLOOR_HEIGHT
          return stairHeight
        }
      }
      
      for (let floor = totalFloors; floor >= 0; floor--) {
        const floorY = floor * FLOOR_HEIGHT
        return floorY
      }
      
      return 0
    }

    const isOnStaircase = (x: number, z: number): { onStairs: boolean; floor: number; staircase: StaircaseData | null } => {
      for (const staircase of staircases) {
        const [sx, sy, sz] = staircase.position
        
        const localX = x - sx
        const localZ = z - sz
        
        const rotatedX = -localZ
        const rotatedZ = localX
        
        const stairLength = STAIR_COUNT * STAIR_DEPTH
        const halfWidth = STAIR_WIDTH / 2
        
        if (
          rotatedX >= -halfWidth - 0.5 &&
          rotatedX <= halfWidth + 0.5 &&
          rotatedZ >= -0.5 &&
          rotatedZ <= stairLength + 0.5
        ) {
          const progress = Math.max(0, Math.min(1, rotatedZ / stairLength))
          const currentFloor = progress < 0.5 ? staircase.fromFloor : staircase.toFloor
          return { onStairs: true, floor: currentFloor, staircase }
        }
      }
      
      return { onStairs: false, floor: 0, staircase: null }
    }

    return {
      staircases,
      getGroundHeight,
      isOnStaircase,
    }
  }, [staircases, totalFloors])

  return (
    <StaircaseCollisionContext.Provider value={value}>
      {children}
    </StaircaseCollisionContext.Provider>
  )
}
