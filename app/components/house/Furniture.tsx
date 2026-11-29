'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float } from '@react-three/drei'
import * as THREE from 'three'
import { playClickSound, playCoffeeSound } from '@/lib/audio'

// ==========================================
// 1. RECEPTION DESK (Lobby / Floor 0)
// ==========================================
export function ReceptionDesk({ position = [0, 0, 0] }: { position?: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Curved main desk body */}
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.2, 1.1, 1.4]} />
        <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.4} />
      </mesh>

      {/* Front Fluted Panel */}
      <mesh position={[0, 0.55, 0.72]}>
        <boxGeometry args={[4.0, 0.95, 0.05]} />
        <meshStandardMaterial color="#334155" roughness={0.6} metalness={0.2} />
      </mesh>

      {/* Marble Countertop */}
      <mesh position={[0, 1.12, 0]} castShadow>
        <boxGeometry args={[4.4, 0.06, 1.6]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.15} metalness={0.1} />
      </mesh>

      {/* Plinth LED glow line */}
      <mesh position={[0, 0.04, 0.71]}>
        <boxGeometry args={[4.2, 0.04, 0.02]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* Receptionist Computer Display */}
      <group position={[0.6, 1.15, 0.1]}>
        {/* Screen */}
        <mesh position={[0, 0.28, 0]}>
          <boxGeometry args={[0.7, 0.42, 0.03]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Display face */}
        <mesh position={[0, 0.28, 0.016]}>
          <planeGeometry args={[0.66, 0.38]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
        {/* Stand */}
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.2, 8]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0.01, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.02, 16]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      {/* Keyboard & Mouse */}
      <mesh position={[0.6, 1.155, 0.4]}>
        <boxGeometry args={[0.35, 0.015, 0.12]} />
        <meshStandardMaterial color="#334155" roughness={0.5} />
      </mesh>
      <mesh position={[0.9, 1.155, 0.4]}>
        <boxGeometry args={[0.06, 0.015, 0.1]} />
        <meshStandardMaterial color="#334155" roughness={0.5} />
      </mesh>

      {/* Welcome Sign Plaque */}
      <Text
        position={[0, 0.65, 0.76]}
        fontSize={0.22}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        SAEED SHAMS • LOBBY
      </Text>
    </group>
  )
}

// ==========================================
// 2. INTERACTIVE COFFEE BAR & ESPRESSO MACHINE
// ==========================================
interface CoffeeMachineProps {
  position?: [number, number, number]
  onBrew?: () => void
}

export function CoffeeMachine({ position = [0, 0, 0], onBrew }: CoffeeMachineProps) {
  const [brewing, setBrewing] = useState(false)
  const steamRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (brewing && steamRef.current) {
      steamRef.current.children.forEach((p, idx) => {
        p.position.y += delta * 0.8
        p.scale.addScalar(delta * 0.5)
        if (p.position.y > 0.6) {
          p.position.y = 0.05
          p.scale.set(0.04, 0.04, 0.04)
        }
      })
    }
  })

  const handleInteract = (e: any) => {
    e.stopPropagation()
    if (brewing) return
    setBrewing(true)
    playCoffeeSound()
    onBrew?.()
    setTimeout(() => {
      setBrewing(false)
    }, 4000)
  }

  return (
    <group position={position}>
      {/* Credenza / Coffee Bar Table */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.9, 0.8]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.3} />
      </mesh>
      {/* Countertop */}
      <mesh position={[0, 0.91, 0]}>
        <boxGeometry args={[2.05, 0.04, 0.85]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.2} metalness={0.1} />
      </mesh>

      {/* Espresso Machine Unit */}
      <group
        position={[0, 0.93, 0]}
        onClick={handleInteract}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default'
        }}
      >
        {/* Machine Body */}
        <mesh position={[0, 0.22, 0]} castShadow>
          <boxGeometry args={[0.55, 0.44, 0.45]} />
          <meshStandardMaterial
            color={brewing ? '#0284c7' : '#0f172a'}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>
        {/* Chrome Faceplate */}
        <mesh position={[0, 0.22, 0.23]}>
          <planeGeometry args={[0.48, 0.38]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.1} />
        </mesh>
        {/* Pressure Gauge */}
        <mesh position={[0, 0.32, 0.235]}>
          <circleGeometry args={[0.045, 16]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
        {/* Portafilter Group Head */}
        <mesh position={[0, 0.16, 0.28]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.04, 0.12, 16]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Portafilter Handle */}
        <mesh position={[0.1, 0.16, 0.36]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.015, 0.018, 0.14, 8]} />
          <meshStandardMaterial color="#78350f" roughness={0.4} />
        </mesh>
        {/* Drip Tray */}
        <mesh position={[0, 0.03, 0.25]}>
          <boxGeometry args={[0.4, 0.05, 0.16]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.15} />
        </mesh>
        {/* Ceramic Coffee Cup */}
        <mesh position={[0, 0.09, 0.25]}>
          <cylinderGeometry args={[0.04, 0.03, 0.07, 16]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>

        {/* Coffee Steam Particles */}
        {brewing && (
          <group ref={steamRef} position={[0, 0.15, 0.25]}>
            {[0, 1, 2, 3].map((i) => (
              <mesh key={i} position={[(i - 1.5) * 0.02, 0.05 + i * 0.1, 0]}>
                <sphereGeometry args={[0.04, 8, 8]} />
                <meshBasicMaterial color="#f8fafc" transparent opacity={0.6} />
              </mesh>
            ))}
          </group>
        )}

        {/* Interactive Floating Label */}
        <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
          <group position={[0, 0.65, 0.2]}>
            <Text
              fontSize={0.12}
              color={brewing ? '#38bdf8' : '#f59e0b'}
              anchorX="center"
              anchorY="middle"
            >
              {brewing ? '☕ در حال دم کشیدن اسپرسو...' : '☕ کلیک کنید: نوشیدن قهوه'}
            </Text>
          </group>
        </Float>
      </group>
    </group>
  )
}

// ==========================================
// 3. MODERN LOUNGE SOFA & COFFEE TABLE
// ==========================================
export function LoungeArea({ position = [0, 0, 0] }: { position?: [number, number, number] }) {
  return (
    <group position={position}>
      {/* 3-Seater Sofa */}
      <group position={[0, 0, 0]}>
        {/* Seat Base */}
        <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.0, 0.35, 1.1]} />
          <meshStandardMaterial color="#1e293b" roughness={0.8} />
        </mesh>
        {/* 3 Seat Cushions */}
        {[-0.95, 0, 0.95].map((cx, i) => (
          <mesh key={`seat-${i}`} position={[cx, 0.55, 0.05]} castShadow>
            <boxGeometry args={[0.9, 0.18, 0.95]} />
            <meshStandardMaterial color="#334155" roughness={0.75} />
          </mesh>
        ))}
        {/* Backrest */}
        <mesh position={[0, 0.75, -0.45]} castShadow>
          <boxGeometry args={[3.0, 0.65, 0.25]} />
          <meshStandardMaterial color="#1e293b" roughness={0.8} />
        </mesh>
        {/* 3 Back Cushions */}
        {[-0.95, 0, 0.95].map((cx, i) => (
          <mesh key={`back-${i}`} position={[cx, 0.82, -0.3]} castShadow>
            <boxGeometry args={[0.88, 0.45, 0.14]} />
            <meshStandardMaterial color="#475569" roughness={0.7} />
          </mesh>
        ))}
        {/* Left & Right Armrests */}
        <mesh position={[-1.55, 0.6, 0]} castShadow>
          <boxGeometry args={[0.22, 0.45, 1.1]} />
          <meshStandardMaterial color="#1e293b" roughness={0.8} />
        </mesh>
        <mesh position={[1.55, 0.6, 0]} castShadow>
          <boxGeometry args={[0.22, 0.45, 1.1]} />
          <meshStandardMaterial color="#1e293b" roughness={0.8} />
        </mesh>
        {/* Sofa Tapered Walnut Legs */}
        {[
          [-1.4, -0.45],
          [1.4, -0.45],
          [-1.4, 0.45],
          [1.4, 0.45],
        ].map(([lx, lz], i) => (
          <mesh key={`leg-${i}`} position={[lx, 0.1, lz]}>
            <cylinderGeometry args={[0.03, 0.02, 0.2, 8]} />
            <meshStandardMaterial color="#78350f" roughness={0.5} />
          </mesh>
        ))}
      </group>

      {/* Low Walnut Coffee Table */}
      <group position={[0, 0, 1.6]}>
        <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.8, 0.06, 0.9]} />
          <meshStandardMaterial color="#451a03" roughness={0.35} metalness={0.1} />
        </mesh>
        {/* Table Steel Legs */}
        {[
          [-0.8, -0.38],
          [0.8, -0.38],
          [-0.8, 0.38],
          [0.8, 0.38],
        ].map(([tx, tz], i) => (
          <mesh key={`tleg-${i}`} position={[tx, 0.12, tz]}>
            <cylinderGeometry args={[0.02, 0.02, 0.24, 8]} />
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
        {/* Magazine & Laptop on table */}
        <mesh position={[-0.3, 0.29, 0]}>
          <boxGeometry args={[0.3, 0.015, 0.4]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.6} />
        </mesh>
        {/* Closed Laptop */}
        <mesh position={[0.4, 0.29, 0]}>
          <boxGeometry args={[0.32, 0.015, 0.22]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Designer Area Rug */}
      <mesh position={[0, 0.015, 0.8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.8, 3.0]} />
        <meshStandardMaterial color="#334155" roughness={0.95} />
      </mesh>
    </group>
  )
}

// ==========================================
// 4. INTERACTIVE DEVELOPER WORKSTATION
// ==========================================
interface WorkstationProps {
  position?: [number, number, number]
  onInteract?: () => void
}

export function DeveloperWorkstation({ position = [0, 0, 0], onInteract }: WorkstationProps) {
  const handleClick = (e: any) => {
    e.stopPropagation()
    playClickSound()
    onInteract?.()
  }

  return (
    <group position={position}>
      {/* Ergonomic Desk Top */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.4, 0.05, 1.1]} />
        <meshStandardMaterial color="#451a03" roughness={0.4} metalness={0.1} />
      </mesh>

      {/* Desk Frame & Legs (Black Steel) */}
      {[
        [-1.1, -0.45],
        [1.1, -0.45],
        [-1.1, 0.45],
        [1.1, 0.45],
      ].map(([dx, dz], i) => (
        <mesh key={`dleg-${i}`} position={[dx, 0.36, dz]}>
          <boxGeometry args={[0.06, 0.72, 0.06]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}

      {/* Curved Ultrawide Monitor */}
      <group
        position={[0, 0.78, -0.2]}
        onClick={handleClick}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default'
        }}
      >
        {/* Monitor bezel */}
        <mesh position={[0, 0.35, 0]}>
          <boxGeometry args={[1.2, 0.55, 0.04]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Display screen face with code lines */}
        <mesh position={[0, 0.35, 0.022]}>
          <planeGeometry args={[1.16, 0.51]} />
          <meshBasicMaterial color="#0284c7" />
        </mesh>
        {/* Code display text */}
        <Text
          position={[0, 0.35, 0.03]}
          fontSize={0.045}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.1}
        >
          {`// Saeed's Workspace\nconst engineer = {\n  stack: ['Next.js', 'React', 'Three.js'],\n  mission: 'Crafting Next-Gen Software'\n};\n> Click to inspect profile`}
        </Text>
        {/* Monitor Stand */}
        <mesh position={[0, 0.15, -0.05]}>
          <cylinderGeometry args={[0.03, 0.03, 0.3, 12]} />
          <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.01, 0]}>
          <boxGeometry args={[0.3, 0.02, 0.2]} />
          <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Mechanical Keyboard with RGB Underglow */}
      <mesh position={[0, 0.79, 0.2]}>
        <boxGeometry args={[0.45, 0.02, 0.16]} />
        <meshStandardMaterial color="#1e293b" roughness={0.6} />
      </mesh>
      {/* RGB lightbar */}
      <mesh position={[0, 0.785, 0.12]}>
        <boxGeometry args={[0.44, 0.005, 0.01]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* Precision Mouse & Pad */}
      <mesh position={[0.4, 0.78, 0.2]}>
        <boxGeometry args={[0.3, 0.005, 0.3]} />
        <meshStandardMaterial color="#0f172a" roughness={0.9} />
      </mesh>
      <mesh position={[0.4, 0.79, 0.2]}>
        <boxGeometry args={[0.07, 0.025, 0.12]} />
        <meshStandardMaterial color="#334155" roughness={0.5} />
      </mesh>

      {/* Ergonomic Office Chair */}
      <group position={[0, 0, 0.65]} rotation={[0, Math.PI, 0]}>
        {/* Seat Cushion */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[0.55, 0.08, 0.52]} />
          <meshStandardMaterial color="#1e293b" roughness={0.8} />
        </mesh>
        {/* Mesh Backrest */}
        <mesh position={[0, 0.85, -0.22]} castShadow>
          <boxGeometry args={[0.5, 0.6, 0.06]} />
          <meshStandardMaterial color="#0f172a" roughness={0.9} />
        </mesh>
        {/* Center Cylinder */}
        <mesh position={[0, 0.26, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.15} />
        </mesh>
        {/* 5 Star Base */}
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.04, 5]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>
    </group>
  )
}

// ==========================================
// 5. POTTED PLANTS (Fiddle Leaf Fig / Monstera)
// ==========================================
export function PottedPlant({ position = [0, 0, 0] }: { position?: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Ceramic Planter Pot */}
      <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.22, 0.7, 16]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} metalness={0.1} />
      </mesh>
      {/* Soil */}
      <mesh position={[0, 0.68, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.05, 16]} />
        <meshStandardMaterial color="#271c14" roughness={0.95} />
      </mesh>
      {/* Main Plant Stems */}
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.02, 0.03, 0.9, 8]} />
        <meshStandardMaterial color="#14532d" roughness={0.6} />
      </mesh>
      {/* Lush Fan Leaves */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => {
        const rad = (deg * Math.PI) / 180
        const ly = 0.8 + (i % 3) * 0.25
        return (
          <group key={i} position={[0, ly, 0]} rotation={[0.3, rad, 0.4]}>
            <mesh position={[0.25, 0, 0]}>
              <boxGeometry args={[0.45, 0.02, 0.28]} />
              <meshStandardMaterial color="#15803d" roughness={0.5} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

// ==========================================
// 6. BOOKSHELF & DISPLAY UNIT
// ==========================================
export function Bookshelf({ position = [0, 0, 0] }: { position?: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Outer Cabinet Frame */}
      <mesh position={[0, 1.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 2.6, 0.45]} />
        <meshStandardMaterial color="#0f172a" roughness={0.4} metalness={0.3} />
      </mesh>
      {/* Shelf Dividers */}
      {[0.4, 0.95, 1.5, 2.05].map((sy, i) => (
        <mesh key={`sh-${i}`} position={[0, sy, 0]}>
          <boxGeometry args={[2.1, 0.04, 0.43]} />
          <meshStandardMaterial color="#78350f" roughness={0.4} />
        </mesh>
      ))}
      {/* Books on Shelves */}
      {[-0.7, -0.4, -0.1, 0.2, 0.5, 0.8].map((bx, i) => (
        <mesh key={`b1-${i}`} position={[bx, 0.62, 0]}>
          <boxGeometry args={[0.08, 0.35, 0.28]} />
          <meshStandardMaterial
            color={['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'][i % 5]}
            roughness={0.7}
          />
        </mesh>
      ))}
      {/* Tech Trophy / Award on top shelf */}
      <group position={[0, 1.7, 0]}>
        <mesh position={[0, 0.12, 0]}>
          <octahedronGeometry args={[0.12]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.04, 16]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </group>
  )
}

// ==========================================
// 7. ROOFTOP TELESCOPE (Floor 5 Penthouse)
// ==========================================
interface TelescopeProps {
  position?: [number, number, number]
  onLook?: () => void
}

export function Telescope({ position = [0, 0, 0], onLook }: TelescopeProps) {
  const handleClick = (e: any) => {
    e.stopPropagation()
    playClickSound()
    onLook?.()
  }

  return (
    <group
      position={position}
      onClick={handleClick}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default'
      }}
    >
      {/* Tripod Legs */}
      {[0, 120, 240].map((deg, i) => {
        const rad = (deg * Math.PI) / 180
        return (
          <group key={i} rotation={[0, rad, 0]}>
            <mesh position={[0.25, 0.6, 0]} rotation={[0, 0, -0.3]}>
              <cylinderGeometry args={[0.02, 0.02, 1.3, 8]} />
              <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        )
      })}
      {/* Telescope Mount & Optical Tube */}
      <group position={[0, 1.25, 0]} rotation={[0.25, -Math.PI / 4, 0]}>
        {/* Mount */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Main Brass Optical Barrel */}
        <mesh position={[0, 0, 0.35]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.075, 0.85, 16]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.85} roughness={0.15} />
        </mesh>
        {/* Eyepiece */}
        <mesh position={[0, 0, -0.15]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.035, 0.18, 16]} />
          <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
        <group position={[0, 1.7, 0]}>
          <Text fontSize={0.14} color="#38bdf8" anchorX="center" anchorY="middle">
            🔭 تماشای افق شهر (کلیک کنید)
          </Text>
        </group>
      </Float>
    </group>
  )
}
