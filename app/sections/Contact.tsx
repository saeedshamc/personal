'use client'

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pointer-events-none"
    >
      <div className="max-w-4xl mx-auto z-10 pointer-events-auto">
        <div className="bg-dark-900/60 backdrop-blur-md border border-primary-500/30 rounded-2xl p-8 md:p-12 shadow-2xl text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-gray-300 text-lg mb-6">
            I&apos;m always open to discussing new projects, creative ideas, or opportunities.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border-2 border-primary-500 text-primary-400 rounded-lg font-medium hover:bg-primary-500/10 transition-all flex items-center gap-2"
            >
              <span>💻</span> GitHub
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border-2 border-primary-500 text-primary-400 rounded-lg font-medium hover:bg-primary-500/10 transition-all flex items-center gap-2"
            >
              <span>💼</span> LinkedIn
            </a>
            <a
              href="mailto:your.email@example.com"
              className="px-6 py-3 border-2 border-primary-500 text-primary-400 rounded-lg font-medium hover:bg-primary-500/10 transition-all flex items-center gap-2"
            >
              <span>✉️</span> Email
            </a>
          </div>
          <p className="text-primary-400 text-xl font-semibold mt-8">
            your.email@example.com
          </p>
        </div>
      </div>
    </section>
  )
}
