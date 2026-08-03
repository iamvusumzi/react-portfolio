export type ProjectCategoryColor = 'orange' | 'blue' | 'green'

export interface Project {
  category: string
  categoryColor: ProjectCategoryColor
  title: string
  description: string
  technologies: string[]
  gradientFrom: string
  gradientTo: string
  githubUrl?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    category: 'AI + PROCUREMENT',
    categoryColor: 'orange',
    title: 'BidCure',
    description:
      'Built BidCure to reduce the friction businesses face when discovering and evaluating public procurement opportunities.',
    technologies: ['Java', 'NodeJS', 'Python', 'PostgreSQL', 'ReactJS'],
    gradientFrom: '#FFF3EC',
    gradientTo: '#FFE4CC',
    githubUrl: '',
    liveUrl: 'https://bidcure.co.za/',
  },
  {
    category: 'AI + JOB DISCOVERY',
    categoryColor: 'blue',
    title: 'JobHunter',
    description:
      'Built to simplify job discovery by aggregating opportunities from multiple sources into a single searchable platform. Designed to automatically score and prioritize listings, helping job seekers focus on the most relevant opportunities.',
    technologies: ['Python', 'Java', 'AWS', 'PostgreSQL'],
    gradientFrom: '#EFF6FF',
    gradientTo: '#DBEAFE',
    liveUrl: 'https://github.com/iamvusumzi/jobhunter-system',
  },
  {
    category: 'AI + SUPPORT',
    categoryColor: 'green',
    title: 'SupportDesk (active)',
    description: 'Turns scattered team tribal knowledge into an AI system that resolves and escalates support tickets automatically.',
    technologies: ['Java', 'Python', 'PostgreSQL', 'AWS Bedrock'],
    gradientFrom: '#ECFDF5',
    gradientTo: '#D1FAE5',
    liveUrl: 'https://github.com/iamvusumzi/supporrtdesk',
  },
]
