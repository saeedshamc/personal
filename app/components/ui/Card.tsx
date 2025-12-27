import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  const baseStyles =
    'bg-dark-800/50 backdrop-blur-sm border border-dark-700 rounded-xl p-6 transition-all duration-300'
  const hoverStyles = hover
    ? 'hover:border-primary-500/50 hover:shadow-lg hover:shadow-primary-500/10 hover:-translate-y-1'
    : ''

  return (
    <div className={`${baseStyles} ${hoverStyles} ${className}`}>{children}</div>
  )
}

