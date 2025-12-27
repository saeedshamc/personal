export interface Experience {
    title: string
    company: string
    location: string
    period: string
    description: string[]
    technologies: string[]
  }
  
  export const experiences: Experience[] = [
    {
      title: 'Software Engineer',
      company: 'Your Company',
      location: 'Remote / On-site',
      period: '2023 - Present',
      description: [
        'Developed and maintained scalable web applications using React and Next.js',
        'Collaborated with cross-functional teams to deliver high-quality software solutions',
        'Implemented responsive designs and optimized application performance',
        'Participated in code reviews and contributed to technical decision-making',
      ],
      technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Git'],
    },
    // Add more experiences as needed
  ]
  