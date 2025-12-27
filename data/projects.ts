export interface Project {
    title: string
    description: string
    technologies: string[]
    githubUrl: string
    liveUrl?: string
    image?: string
  }
  
  export const projects: Project[] = [
    {
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website built with Next.js and Three.js, featuring animated 3D backgrounds and smooth interactions.',
      technologies: ['Next.js', 'TypeScript', 'Three.js', 'Tailwind CSS'],
      githubUrl: 'https://github.com/yourusername/portfolio',
      liveUrl: 'https://yourportfolio.com',
    },
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with user authentication, payment integration, and admin dashboard.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      githubUrl: 'https://github.com/yourusername/ecommerce',
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates and team collaboration features.',
      technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
      githubUrl: 'https://github.com/yourusername/task-manager',
    },
    // Add more projects as needed
  ]
  