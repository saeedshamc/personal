import Link from 'next/link'
import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'secondary' | 'outline'
  onClick?: () => void
  className?: string
  target?: string
  rel?: string
}

export default function Button({
  children,
  href,
  variant = 'primary',
  onClick,
  className = '',
  target,
  rel,
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-900 focus:ring-primary-500'

  const variants = {
    primary:
      'bg-primary-600 text-white hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-500/50 active:scale-95',
    secondary:
      'bg-dark-700 text-white hover:bg-dark-600 hover:shadow-lg active:scale-95',
    outline:
      'border-2 border-primary-500 text-primary-400 hover:bg-primary-500/10 hover:border-primary-400 active:scale-95',
  }

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`

  if (href) {
    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        className={combinedClassName}
        aria-label={typeof children === 'string' ? children : 'Link button'}
      >
        {children}
      </Link>
    )
  }

  return (
    <button onClick={onClick} className={combinedClassName} type="button">
      {children}
    </button>
  )
}

