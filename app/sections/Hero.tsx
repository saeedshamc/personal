'use client'

import { useEffect } from 'react'

export default function Hero() {
  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pointer-events-none"
    >
      <div className="max-w-4xl mx-auto text-center z-10 pointer-events-auto">
        <div className="bg-dark-900/60 backdrop-blur-md border border-primary-500/30 rounded-2xl p-8 md:p-12 shadow-2xl">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary-400 via-primary-300 to-primary-500 bg-clip-text text-transparent">
            Software Engineer
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Highly motivated and hardworking software engineer passionate about
            building innovative solutions and continuous learning.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-all hover:shadow-lg hover:shadow-primary-500/50"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border-2 border-primary-500 text-primary-400 rounded-lg font-medium hover:bg-primary-500/10 transition-all"
            >
              LinkedIn
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-dark-700 text-white rounded-lg font-medium hover:bg-dark-600 transition-all"
            >
              Resume
            </a>
          </div>
        </div>
        <div className="mt-16 text-center">
          <p className="text-primary-400 text-sm mb-2">Scroll to explore</p>
          <div className="animate-bounce text-primary-400">
            <svg
              className="w-6 h-6 mx-auto"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
