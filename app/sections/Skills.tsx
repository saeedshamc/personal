'use client'

import Link from 'next/link'

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto z-10 pointer-events-auto">
        <div className="bg-dark-900/60 backdrop-blur-md border border-primary-500/30 rounded-2xl p-8 md:p-12 shadow-2xl text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            Explore each skill in a dedicated 3D room. Walk through different rooms and discover detailed information.
          </p>
          <Link
            href="/skills"
            className="inline-block px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-lg font-semibold text-lg hover:from-primary-700 hover:to-primary-600 transition-all hover:shadow-lg hover:shadow-primary-500/50 transform hover:scale-105"
          >
            🏠 Enter 3D Skills Rooms
          </Link>
          <div className="mt-6 text-sm text-gray-500">
            💡 Use mouse to rotate, scroll to navigate between rooms
          </div>
        </div>
      </div>
    </section>
  )
}
