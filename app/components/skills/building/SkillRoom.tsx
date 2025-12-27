'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, Html } from '@react-three/drei'
import * as THREE from 'three'
import { Skill } from '@/data/skills'
import { ViewMode } from '../Skills3DExperience'
import RoomDoor from './RoomDoor'
import RoomInterior from './RoomInterior'

interface SkillRoomProps {
  skill: Skill
  position: [number, number, number]
  roomIndex: number
  isActive: boolean
  viewMode: ViewMode
  onEnter: () => void
  onExit: () => void
}

const skillDetails: Record<string, {
  description: string
  level: string
  projects: string
  experience: string
  technologies: string[]
  achievements: string[]
}> = {
  'React.js': {
    description: 'Modern UI library for building interactive user interfaces with component-based architecture and virtual DOM',
    level: 'Advanced',
    projects: '10+ projects',
    experience: '3+ years',
    technologies: ['Hooks', 'Context API', 'Redux', 'React Router'],
    achievements: ['Built complex dashboards', 'Optimized performance', 'Component library'],
  },
  'Next.js': {
    description: 'React framework for production with server-side rendering, static site generation, and API routes',
    level: 'Advanced',
    projects: '8+ projects',
    experience: '2+ years',
    technologies: ['App Router', 'Server Components', 'API Routes', 'Middleware'],
    achievements: ['SEO optimized sites', 'High performance apps', 'Full-stack solutions'],
  },
  'TypeScript': {
    description: 'Typed superset of JavaScript for better code quality, developer experience, and maintainability',
    level: 'Advanced',
    projects: '15+ projects',
    experience: '3+ years',
    technologies: ['Type System', 'Generics', 'Interfaces', 'Enums'],
    achievements: ['Type-safe codebases', 'Reduced bugs', 'Better IDE support'],
  },
  'Python': {
    description: 'Versatile programming language for backend development, automation, data processing, and scripting',
    level: 'Intermediate',
    projects: '5+ projects',
    experience: '2+ years',
    technologies: ['Django', 'Flask', 'FastAPI', 'Pandas'],
    achievements: ['RESTful APIs', 'Data analysis', 'Automation scripts'],
  },
  'Kotlin': {
    description: 'Modern language for Android development with concise syntax, null safety, and coroutines',
    level: 'Intermediate',
    projects: '3+ projects',
    experience: '1+ year',
    technologies: ['Android SDK', 'Coroutines', 'Jetpack Compose', 'Ktor'],
    achievements: ['Native Android apps', 'Modern UI', 'Async operations'],
  },
  'Dart': {
    description: 'Language for Flutter mobile app development with hot reload and cross-platform capabilities',
    level: 'Intermediate',
    projects: '2+ projects',
    experience: '1+ year',
    technologies: ['Flutter', 'Widgets', 'State Management', 'Platform Channels'],
    achievements: ['Cross-platform apps', 'Fast development', 'Beautiful UIs'],
  },
  'Linux': {
    description: 'Expert in Linux system administration, shell scripting, server management, and DevOps practices',
    level: 'Advanced',
    projects: 'Daily use',
    experience: '5+ years',
    technologies: ['Bash', 'Systemd', 'Docker', 'Kubernetes'],
    achievements: ['Server management', 'Automation', 'CI/CD pipelines'],
  },
  'Git': {
    description: 'Version control system for collaborative development, code management, and project tracking',
    level: 'Advanced',
    projects: 'All projects',
    experience: '5+ years',
    technologies: ['GitHub', 'GitLab', 'Branching', 'Merge Strategies'],
    achievements: ['Team collaboration', 'Code reviews', 'Version management'],
  },
  'HTML': {
    description: 'Markup language for structuring web content with semantic HTML5 and accessibility features',
    level: 'Advanced',
    projects: 'All web projects',
    experience: '5+ years',
    technologies: ['HTML5', 'Semantic Tags', 'Forms', 'Accessibility'],
    achievements: ['SEO optimized', 'Accessible sites', 'Modern markup'],
  },
  'CSS': {
    description: 'Styling language with expertise in modern CSS, animations, responsive design, and preprocessors',
    level: 'Advanced',
    projects: 'All web projects',
    experience: '5+ years',
    technologies: ['CSS3', 'Flexbox', 'Grid', 'Animations', 'Tailwind'],
    achievements: ['Responsive designs', 'Smooth animations', 'Modern layouts'],
  },
  'JavaScript': {
    description: 'Core programming language for web development with ES6+ features, async programming, and DOM manipulation',
    level: 'Advanced',
    projects: 'All web projects',
    experience: '5+ years',
    technologies: ['ES6+', 'Async/Await', 'Promises', 'DOM API'],
    achievements: ['Interactive websites', 'Dynamic content', 'API integration'],
  },
  'C++': {
    description: 'System programming language for performance-critical applications, game development, and embedded systems',
    level: 'Intermediate',
    projects: '3+ projects',
    experience: '2+ years',
    technologies: ['STL', 'OOP', 'Templates', 'Memory Management'],
    achievements: ['Performance optimization', 'System programming', 'Algorithm implementation'],
  },
  'Network+': {
    description: 'Network fundamentals, protocols, troubleshooting, and infrastructure expertise',
    level: 'Certified',
    projects: 'Network projects',
    experience: 'Certified',
    technologies: ['TCP/IP', 'Routing', 'Switching', 'Security'],
    achievements: ['Network certification', 'Infrastructure design', 'Troubleshooting'],
  },
  'CEH': {
    description: 'Certified Ethical Hacker with knowledge of security testing, penetration testing, and vulnerability assessment',
    level: 'Certified',
    projects: 'Security projects',
    experience: 'Certified',
    technologies: ['Penetration Testing', 'Vulnerability Assessment', 'Security Tools'],
    achievements: ['Security certification', 'Ethical hacking', 'Security audits'],
  },
  'SEO': {
    description: 'Search Engine Optimization for improving website visibility, rankings, and organic traffic',
    level: 'Intermediate',
    projects: 'Multiple websites',
    experience: '2+ years',
    technologies: ['On-Page SEO', 'Technical SEO', 'Content Strategy', 'Analytics'],
    achievements: ['Improved rankings', 'Increased traffic', 'Better visibility'],
  },
  'GitHub': {
    description: 'Code hosting platform for version control, collaboration, CI/CD, and project management',
    level: 'Advanced',
    projects: 'All projects',
    experience: '5+ years',
    technologies: ['Actions', 'Pages', 'Packages', 'Projects'],
    achievements: ['CI/CD pipelines', 'Open source', 'Team collaboration'],
  },
  'SQL': {
    description: 'Structured Query Language for database management, data manipulation, and query optimization',
    level: 'Intermediate',
    projects: '5+ projects',
    experience: '2+ years',
    technologies: ['MySQL', 'PostgreSQL', 'Queries', 'Joins'],
    achievements: ['Database design', 'Query optimization', 'Data analysis'],
  },
  'SQLite': {
    description: 'Lightweight database engine for embedded applications, local storage, and mobile development',
    level: 'Intermediate',
    projects: '3+ projects',
    experience: '1+ year',
    technologies: ['Embedded DB', 'Local Storage', 'Mobile Apps'],
    achievements: ['Mobile databases', 'Local storage', 'Lightweight solutions'],
  },
}

const categoryColors: Record<string, string> = {
  frontend: '#3b82f6',
  backend: '#a855f7',
  mobile: '#10b981',
  tools: '#f59e0b',
  security: '#ef4444',
  database: '#6366f1',
}

export default function SkillRoom({
  skill,
  position,
  roomIndex,
  isActive,
  viewMode,
  onEnter,
  onExit,
}: SkillRoomProps) {
  const roomRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const details = skillDetails[skill.name] || {
    description: 'Professional experience with this technology',
    level: 'Proficient',
    projects: 'Multiple projects',
    experience: 'Experienced',
    technologies: [],
    achievements: [],
  }

  const color = categoryColors[skill.category] || '#64748b'
  const isLeft = position[0] < 0

  useFrame(() => {
    if (roomRef.current && hovered) {
      roomRef.current.rotation.y = Math.sin(Date.now() * 0.001) * 0.05
    }
  })

  // Show interior when active
  if (isActive && viewMode === 'room') {
    return (
      <RoomInterior
        skill={skill}
        details={details}
        color={color}
        position={position}
        onExit={onExit}
      />
    )
  }

  // Calculate door position on corridor wall
  // Corridor width is 6, so walls are at -3 and +3
  const corridorWallX = isLeft ? -3 : 3
  const doorZ = position[2] // Use the Z position from building

  return (
    <group ref={roomRef}>
      {/* Room Exterior - Only show when not inside */}
      {viewMode === 'corridor' && (
        <>
          {/* Room Door - On Corridor Wall */}
          <RoomDoor
            position={[corridorWallX, 1.5, doorZ]}
            rotation={[0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0]}
            color={color}
            skillName={skill.name}
            roomNumber={roomIndex + 1}
            onEnter={onEnter}
            isHovered={hovered}
            onHover={setHovered}
            isLeft={isLeft}
          />

          {/* Room Sign Board - Inside corridor, positioned above door */}
          <Float speed={1} rotationIntensity={0.2} floatIntensity={0.2}>
            <group position={[corridorWallX + (isLeft ? 0.05 : -0.05), 4.2, doorZ]}>
              {/* Sign Board - Facing both sides (rotated 90 degrees) */}
              <mesh rotation={[0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0]}>
                <boxGeometry args={[1.8, 0.7, 0.12]} />
                <meshStandardMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={0.5}
                  metalness={0.7}
                  roughness={0.3}
                />
              </mesh>
              
              {/* Sign Text - Front side (facing corridor center) */}
              <Text
                position={[isLeft ? 0.1 : -0.1, 0.1, 0.07]}
                rotation={[0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0]}
                fontSize={0.28}
                color="#ffffff"
                anchorX="center"
                anchorY="middle"
                maxWidth={1.5}
              >
                {skill.name}
              </Text>

              {/* Sign Text - Back side (facing wall) */}
              <Text
                position={[isLeft ? -0.1 : 0.1, 0.1, -0.07]}
                rotation={[0, isLeft ? -Math.PI / 2 : Math.PI / 2, 0]}
                fontSize={0.28}
                color="#ffffff"
                anchorX="center"
                anchorY="middle"
                maxWidth={1.5}
              >
                {skill.name}
              </Text>

              {/* Room Number on Sign - Front side */}
              <Text
                position={[isLeft ? 0.1 : -0.1, -0.2, 0.07]}
                rotation={[0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0]}
                fontSize={0.14}
                color="#e2e8f0"
                anchorX="center"
                anchorY="middle"
              >
                #{roomIndex + 1}
              </Text>

              {/* Room Number on Sign - Back side */}
              <Text
                position={[isLeft ? -0.1 : 0.1, -0.2, -0.07]}
                rotation={[0, isLeft ? -Math.PI / 2 : Math.PI / 2, 0]}
                fontSize={0.14}
                color="#e2e8f0"
                anchorX="center"
                anchorY="middle"
              >
                #{roomIndex + 1}
              </Text>
            </group>
          </Float>
        </>
      )}

      {/* Room Interior - Only render when inside */}
      {isActive && viewMode === 'room' && (
        <RoomInterior
          skill={skill}
          details={details}
          color={color}
          position={position}
          onExit={onExit}
        />
      )}
    </group>
  )
}

