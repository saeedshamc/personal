'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, Html } from '@react-three/drei'
import * as THREE from 'three'
import { skills } from '@/data/skills'

interface SkillsRoomProps {
  position: [number, number, number]
}

interface SkillCard3DProps {
  skill: { name: string; category: string }
  position: [number, number, number]
  onHover: (skill: { name: string; category: string } | null) => void
  isSelected: boolean
}

function SkillCard3D({ skill, position, onHover, isSelected }: SkillCard3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      const scale = hovered || isSelected ? 1.3 : 1
      meshRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1)
      
      if (hovered || isSelected) {
        meshRef.current.rotation.y += 0.02
      }
    }
  })

  const categoryColors: Record<string, string> = {
    frontend: '#3b82f6',
    backend: '#a855f7',
    mobile: '#10b981',
    tools: '#f59e0b',
    security: '#ef4444',
    database: '#6366f1',
  }

  const color = categoryColors[skill.category] || '#64748b'

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={() => {
          setHovered(true)
          onHover(skill)
        }}
        onPointerOut={() => {
          setHovered(false)
          onHover(null)
        }}
      >
        <boxGeometry args={[1.5, 0.8, 0.2]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered || isSelected ? 0.5 : 0.2}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <Text
        position={[position[0], position[1], position[2] + 0.2]}
        fontSize={0.15}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.2}
      >
        {skill.name}
      </Text>
    </Float>
  )
}

export default function SkillsRoom({ position }: SkillsRoomProps) {
  const groupRef = useRef<THREE.Group>(null)
  const [selectedSkill, setSelectedSkill] = useState<{ name: string; category: string } | null>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.1
    }
  })

  // Arrange skills in a 3D grid/sphere
  const skillPositions = useRef(
    skills.map((_, i) => {
      const angle = (i / skills.length) * Math.PI * 2
      const radius = 4
      const x = Math.cos(angle) * radius
      const z = Math.sin(angle) * radius
      const y = (i % 3 - 1) * 2
      return [x, y, z] as [number, number, number]
    })
  )

  const skillDetails: Record<string, { description: string; level: string; projects: string; experience: string }> = {
    'React.js': {
      description: 'Modern UI library for building interactive user interfaces with component-based architecture',
      level: 'Advanced',
      projects: '10+ projects',
      experience: '3+ years',
    },
    'Next.js': {
      description: 'React framework for production with server-side rendering and static site generation',
      level: 'Advanced',
      projects: '8+ projects',
      experience: '2+ years',
    },
    'TypeScript': {
      description: 'Typed superset of JavaScript for better code quality and developer experience',
      level: 'Advanced',
      projects: '15+ projects',
      experience: '3+ years',
    },
    'Python': {
      description: 'Versatile programming language for backend development, automation, and data processing',
      level: 'Intermediate',
      projects: '5+ projects',
      experience: '2+ years',
    },
    'Kotlin': {
      description: 'Modern language for Android development with concise syntax and null safety',
      level: 'Intermediate',
      projects: '3+ projects',
      experience: '1+ year',
    },
    'Dart': {
      description: 'Language for Flutter mobile app development with hot reload capabilities',
      level: 'Intermediate',
      projects: '2+ projects',
      experience: '1+ year',
    },
    'Linux': {
      description: 'Expert in Linux system administration, shell scripting, and server management',
      level: 'Advanced',
      projects: 'Daily use',
      experience: '5+ years',
    },
    'Git': {
      description: 'Version control system for collaborative development and code management',
      level: 'Advanced',
      projects: 'All projects',
      experience: '5+ years',
    },
    'HTML': {
      description: 'Markup language for structuring web content and semantic HTML5',
      level: 'Advanced',
      projects: 'All web projects',
      experience: '5+ years',
    },
    'CSS': {
      description: 'Styling language with expertise in modern CSS, animations, and responsive design',
      level: 'Advanced',
      projects: 'All web projects',
      experience: '5+ years',
    },
    'JavaScript': {
      description: 'Core programming language for web development with ES6+ features',
      level: 'Advanced',
      projects: 'All web projects',
      experience: '5+ years',
    },
    'C++': {
      description: 'System programming language for performance-critical applications',
      level: 'Intermediate',
      projects: '3+ projects',
      experience: '2+ years',
    },
    'Network+': {
      description: 'Network fundamentals, protocols, and troubleshooting expertise',
      level: 'Certified',
      projects: 'Network projects',
      experience: 'Certified',
    },
    'CEH': {
      description: 'Certified Ethical Hacker with knowledge of security testing and penetration testing',
      level: 'Certified',
      projects: 'Security projects',
      experience: 'Certified',
    },
    'SEO': {
      description: 'Search Engine Optimization for improving website visibility and rankings',
      level: 'Intermediate',
      projects: 'Multiple websites',
      experience: '2+ years',
    },
    'GitHub': {
      description: 'Code hosting platform for version control and collaboration',
      level: 'Advanced',
      projects: 'All projects',
      experience: '5+ years',
    },
    'SQL': {
      description: 'Structured Query Language for database management and data manipulation',
      level: 'Intermediate',
      projects: '5+ projects',
      experience: '2+ years',
    },
    'SQLite': {
      description: 'Lightweight database engine for embedded applications and local storage',
      level: 'Intermediate',
      projects: '3+ projects',
      experience: '1+ year',
    },
  }

  return (
    <group position={position} ref={groupRef}>
      {/* Room title */}
      <Text
        position={[0, 6, 0]}
        fontSize={1}
        color="#3b82f6"
        anchorX="center"
        anchorY="middle"
      >
        Skills & Technologies
      </Text>

      {/* Skills arranged in 3D space */}
      {skills.map((skill, index) => (
        <SkillCard3D
          key={skill.name}
          skill={skill}
          position={skillPositions.current[index]}
          onHover={setSelectedSkill}
          isSelected={selectedSkill?.name === skill.name}
        />
      ))}

      {/* Skill details panel */}
      {selectedSkill && (
        <Html
          position={[0, -3, 0]}
          center
          transform
          occlude
          style={{ pointerEvents: 'none' }}
        >
          <div className="bg-dark-800/90 backdrop-blur-md border border-primary-500/50 rounded-lg p-6 min-w-[320px] max-w-[420px] shadow-2xl">
            <h3 className="text-2xl font-bold text-primary-400 mb-3">
              {selectedSkill.name}
            </h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              {skillDetails[selectedSkill.name]?.description || 'Professional experience with this technology'}
            </p>
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">Level:</span>
                <span className="px-3 py-1 bg-primary-500/20 text-primary-300 rounded-full border border-primary-500/30 text-sm">
                  {skillDetails[selectedSkill.name]?.level || 'Proficient'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">Projects:</span>
                <span className="text-gray-400 text-sm">
                  {skillDetails[selectedSkill.name]?.projects || 'Multiple projects'}
                </span>
              </div>
              {skillDetails[selectedSkill.name]?.experience && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Experience:</span>
                  <span className="text-gray-400 text-sm">
                    {skillDetails[selectedSkill.name].experience}
                  </span>
                </div>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-4 italic">
              💡 Hover over other skills to explore more
            </p>
          </div>
        </Html>
      )}

      {/* Connecting lines between skills */}
      <group>
        {skills.slice(0, 6).map((_, i) => {
          if (i === skills.length - 1) return null
          const start = skillPositions.current[i]
          const end = skillPositions.current[(i + 1) % skills.length]
          return (
            <line key={i}>
              <bufferGeometry>
                <bufferAttribute
                  attach="attributes-position"
                  count={2}
                  array={new Float32Array([...start, ...end])}
                  itemSize={3}
                />
              </bufferGeometry>
              <lineBasicMaterial color="#3b82f6" opacity={0.2} transparent />
            </line>
          )
        })}
      </group>
    </group>
  )
}

