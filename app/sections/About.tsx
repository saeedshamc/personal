'use client'

import { motion } from 'framer-motion'
import Card from '../components/ui/Card'

export default function About() {
  const qualities = [
    {
      title: 'Continuous Learning',
      description: 'Always staying updated with the latest technologies and best practices',
      icon: '📚',
    },
    {
      title: 'Problem Solving',
      description: 'Passionate about tackling complex challenges and finding elegant solutions',
      icon: '🧩',
    },
    {
      title: 'Team Collaboration',
      description: 'Excellent team player with strong communication and collaboration skills',
      icon: '🤝',
    },
    {
      title: 'Code Quality',
      description: 'Focused on writing clean, maintainable, and performant code',
      icon: '✨',
    },
  ]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-900/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get to know more about my journey and values
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto mb-16">
          <Card>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="prose prose-invert max-w-none"
            >
              <p className="text-lg text-gray-300 leading-relaxed mb-4">
                I am a highly motivated and hardworking software engineer with a
                strong passion for personal growth and self-development. My
                journey in software development is driven by curiosity and a
                relentless desire to learn and improve my skills.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-4">
                I believe in the power of continuous learning and always strive
                to stay updated with the latest technologies and best practices
                in the industry. Whether it's exploring new frameworks,
                understanding complex algorithms, or contributing to open-source
                projects, I approach every opportunity as a chance to grow.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-4">
                As an excellent team player, I value collaboration and
                communication. I enjoy working with diverse teams to solve
                challenging problems and build innovative solutions. My focus is
                always on writing clean, maintainable, and performant code that
                not only meets requirements but also exceeds expectations.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies,
                reading technical blogs, or working on personal projects that
                push my boundaries and expand my skill set.
              </p>
            </motion.div>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {qualities.map((quality, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card hover className="text-center h-full">
                <div className="text-4xl mb-4">{quality.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {quality.title}
                </h3>
                <p className="text-gray-400 text-sm">{quality.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

