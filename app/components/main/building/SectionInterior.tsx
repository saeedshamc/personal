'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, Html } from '@react-three/drei'
import * as THREE from 'three'
import Link from 'next/link'
import Building3D from '../../skills/Building3D'
import { skills } from '@/data/skills'
import { ViewMode } from '../Main3DExperience'

interface Section {
  id: string
  name: string
  category: string
}

interface SectionInteriorProps {
  section: Section
  color: string
  position: [number, number, number]
  onExit: () => void
  onEnterSkillRoom?: (index: number) => void
  onExitSkillRoom?: () => void
  currentSkillRoomIndex?: number | null
  skillViewMode?: ViewMode
}

export default function SectionInterior({
  section,
  color,
  position,
  onExit,
  onEnterSkillRoom,
  onExitSkillRoom,
  currentSkillRoomIndex,
  skillViewMode = 'corridor',
}: SectionInteriorProps) {
  const roomRef = useRef<THREE.Group>(null)

  useFrame(() => {
    if (roomRef.current) {
      // Subtle room animations
    }
  })

  // Section-specific content
  const getSectionContent = () => {
    switch (section.id) {
      case 'about':
        return {
          title: 'About Me',
          description: 'Learn more about my journey and values',
          content: (
            <div className="text-center space-y-4">
              <p className="text-gray-300">
                Highly motivated and hardworking software engineer with a strong passion
                for personal growth and self-development. Excellent team player with strong
                communication skills, enjoys problem-solving and technical challenges.
              </p>
            </div>
          ),
        }
      case 'skills':
        return {
          title: 'Skills & Technologies',
          description: 'Explore my technical expertise',
          content: null, // Will be handled separately in 3D
          isSkillsRoom: true, // Flag to indicate this is the skills room
        }
      case 'experience':
        return {
          title: 'Experience',
          description: 'My professional journey',
          content: (
            <div className="text-center space-y-4">
              <p className="text-gray-300">
                Professional experience and career milestones.
              </p>
            </div>
          ),
        }
      case 'projects':
        return {
          title: 'Projects',
          description: 'Featured projects and creations',
          content: (
            <div className="text-center space-y-4">
              <p className="text-gray-300">
                Explore my projects and technical achievements.
              </p>
            </div>
          ),
        }
      case 'contact':
        return {
          title: 'Contact',
          description: 'Get in touch',
          content: (
            <div className="text-center space-y-4">
              <p className="text-gray-300 mb-4">
                I&apos;m always open to discussing new projects and opportunities.
              </p>
              <a
                href="mailto:your.email@example.com"
                className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Send Email
              </a>
            </div>
          ),
        }
      default:
        return {
          title: section.name,
          description: 'Section content',
          content: <div className="text-gray-300">Content coming soon...</div>,
        }
    }
  }

  const content = getSectionContent()

  // اگر Skills room باشه، راهروی Skills رو نمایش بده
  if (section.id === 'skills' && onEnterSkillRoom && onExitSkillRoom) {
    return (
      <group ref={roomRef} position={[0, 0, 0]}>
        {/* Skills Building 3D - نمایش راهروی Skills */}
        {/* موقعیت را reset می‌کنیم تا راهروی Skills در مرکز باشد */}
        <Building3D
          skills={skills}
          currentRoomIndex={currentSkillRoomIndex || null}
          viewMode={skillViewMode}
          onEnterRoom={onEnterSkillRoom}
          onExitRoom={onExitSkillRoom}
          onExitSkillsRoom={onExit} // Exit from Skills room to main corridor
        />
      </group>
    )
  }

  return (
    <group ref={roomRef} position={position}>
      {/* Room Walls */}
      <mesh rotation={[0, 0, 0]} position={[0, 2.5, -5]} receiveShadow>
        <planeGeometry args={[10, 5]} />
        <meshStandardMaterial
          color="#1a1a1f"
          emissive="#25252a"
          emissiveIntensity={0.1}
          metalness={0.2}
          roughness={0.8}
        />
      </mesh>

      {/* Room Title */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <Text
          position={[0, 4, -4]}
          fontSize={1.2}
          color={color}
          anchorX="center"
          anchorY="middle"
          fontWeight="bold"
        >
          {content.title}
        </Text>
      </Float>

      {/* Room Description */}
      <Text
        position={[0, 2.5, -4]}
        fontSize={0.4}
        color="#94a3b8"
        anchorX="center"
        anchorY="middle"
        maxWidth={8}
      >
        {content.description}
      </Text>

      {/* Room Content - HTML overlay */}
      {content.content && (
        <Html
          position={[0, 0, -4]}
          center
          transform
          occlude
          style={{
            width: '400px',
            pointerEvents: 'auto',
          }}
        >
          <div className="bg-dark-900/90 backdrop-blur-md border border-primary-500/30 rounded-lg p-6 shadow-2xl">
            {content.content}
          </div>
        </Html>
      )}

      {/* Exit Button */}
      <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
        <group position={[0, -2, -4]}>
          <mesh
            onClick={onExit}
            onPointerOver={() => {
              document.body.style.cursor = 'pointer'
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'default'
            }}
          >
            <boxGeometry args={[2, 0.6, 0.2]} />
            <meshStandardMaterial
              color="#ef4444"
              emissive="#dc2626"
              emissiveIntensity={0.5}
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
          <Text
            position={[0, 0, 0.15]}
            fontSize={0.2}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            Exit
          </Text>
        </group>
      </Float>
    </group>
  )
}

