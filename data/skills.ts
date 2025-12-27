export interface Skill {
    name: string
    category: 'frontend' | 'backend' | 'mobile' | 'tools' | 'security' | 'database'
  }
  
  export const skills: Skill[] = [
    { name: 'React.js', category: 'frontend' },
    { name: 'Next.js', category: 'frontend' },
    { name: 'HTML', category: 'frontend' },
    { name: 'CSS', category: 'frontend' },
    { name: 'JavaScript', category: 'frontend' },
    { name: 'TypeScript', category: 'frontend' },
    { name: 'Kotlin', category: 'mobile' },
    { name: 'Dart', category: 'mobile' },
    { name: 'Python', category: 'backend' },
    { name: 'C++', category: 'backend' },
    { name: 'Linux', category: 'tools' },
    { name: 'Network+', category: 'security' },
    { name: 'CEH', category: 'security' },
    { name: 'SEO', category: 'tools' },
    { name: 'Git', category: 'tools' },
    { name: 'GitHub', category: 'tools' },
    { name: 'SQL', category: 'database' },
    { name: 'SQLite', category: 'database' },
  ]
  