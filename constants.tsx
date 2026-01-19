
import { Project, SkillCategory } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: '3PL Logistics Ecosystem',
    category: 'Web',
    description: 'A massive end-to-end logistics platform featuring order management, real-time shipment tracking, and a mobile driver companion app.',
    tech: ['.NET MVC', 'Node.js', 'PostgreSQL', 'Flutter'],
    image: '/assets/3pl.png'
  },
  {
    id: '2',
    title: 'Uni-Event Management',
    category: 'Mobile',
    description: 'Campus-wide event platform with automated push notifications, biometric authentication, and real-time synchronization.',
    tech: ['Flutter', 'Firebase', 'Cloud Functions'],
    image: '/assets/mobile_app.png'
  },
  {
    id: '3',
    title: 'Pharma Inventory Pro',
    category: 'Desktop',
    description: 'Enterprise desktop solution for pharmaceutical management, handling complex sales, repair logs, and employee operational tracking.',
    tech: ['.NET', 'SQL Server', 'DevExpress'],
    image: '/assets/Shop_software.png'
  },
  {
    id: '4',
    title: 'Automated Data Engine',
    category: 'AI',
    description: 'High-scale web scraping and data processing architecture generating insights for market analysis using intelligent bots.',
    tech: ['Python', 'Flask', 'Selenium', 'Gemini API'],
    image: '/assets/scrapper.png'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Web & Backend',
    skills: [
      { name: '.NET MVC', icon: 'fa-brands fa-microsoft' },
      { name: 'Laravel', icon: 'fa-brands fa-laravel' },
      { name: 'Node.js', icon: 'fa-brands fa-node-js' },
      { name: 'Next.js', icon: 'fa-solid fa-n' },
      { name: 'React', icon: 'fa-brands fa-react' }
    ]
  },
  {
    title: 'Mobile & Desktop',
    skills: [
      { name: 'Flutter', icon: 'fa-solid fa-mobile-screen' },
      { name: 'Firebase', icon: 'fa-solid fa-fire' },
      { name: 'Desktop Apps', icon: 'fa-solid fa-desktop' },
      { name: 'Authentication', icon: 'fa-solid fa-shield-halved' }
    ]
  },
  {
    title: 'Data & Intelligence',
    skills: [
      { name: 'PostgreSQL', icon: 'fa-solid fa-database' },
      { name: 'MySQL', icon: 'fa-solid fa-server' },
      { name: 'AI Chatbots', icon: 'fa-solid fa-robot' },
      { name: 'Scraping', icon: 'fa-solid fa-spider' }
    ]
  }
];
