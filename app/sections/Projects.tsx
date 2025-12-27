'use client'

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto z-10 pointer-events-auto">
        <div className="bg-dark-900/60 backdrop-blur-md border border-primary-500/30 rounded-2xl p-8 md:p-12 shadow-2xl text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore my projects in the 3D space. Each project is a unique creation.
          </p>
        </div>
      </div>
    </section>
  )
}
