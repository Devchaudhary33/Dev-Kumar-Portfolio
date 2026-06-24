import {
  SiCss,
  SiExpress,
  SiFirebase,
  SiFlask,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const

export const stats = [
  { value: '8+', label: 'Projects built' },
  { value: '4', label: 'Internships' },
  { value: '10+', label: 'Technologies' },
] as const

export const skillGroups = [
  {
    title: 'Frontend',
    note: 'Interfaces that feel fast and intentional.',
    skills: [
      { name: 'HTML5', level: 92, icon: SiHtml5 },
      { name: 'CSS3', level: 88, icon: SiCss },
      { name: 'JavaScript', level: 86, icon: SiJavascript },
      { name: 'React.js', level: 84, icon: SiReact },
      { name: 'Tailwind CSS', level: 88, icon: SiTailwindcss },
    ],
  },
  {
    title: 'Backend',
    note: 'Reliable services, APIs, and application logic.',
    skills: [
      { name: 'Node.js', level: 80, icon: SiNodedotjs },
      { name: 'Express.js', level: 80, icon: SiExpress },
      { name: 'Python', level: 82, icon: SiPython },
      { name: 'Flask', level: 76, icon: SiFlask },
    ],
  },
  {
    title: 'Database & tools',
    note: 'A practical toolkit for shipping end to end.',
    skills: [
      { name: 'MongoDB', level: 78, icon: SiMongodb },
      { name: 'Firebase', level: 74, icon: SiFirebase },
      { name: 'Git', level: 84, icon: SiGit },
      { name: 'GitHub', level: 86, icon: SiGithub },
      { name: 'VS Code', level: 92, icon: VscVscode },
      { name: 'Postman', level: 80, icon: SiPostman },
    ],
  },
] as const

export const internships = [
  { company: 'Leavecode Technologies', role: 'Web Developer Intern', index: '01' },
  { company: 'CodSoft', role: 'Web Development Intern', index: '02' },
  { company: 'Coding Junior', role: 'Coding Intern', index: '03' },
  { company: 'Digital Tatsat', role: 'Web Development Intern', index: '04' },
] as const

export const projects = [
  {
    title: 'COER SmartHub',
    description: 'A smart university navigation and information platform designed to make campus life simpler for students.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    category: 'Full Stack',
    accent: 'from-amber-500/30 via-orange-500/10 to-transparent',
  },
  {
    title: 'Facial Emotion Recognition',
    description: 'AI-powered application capable of detecting emotions through facial expressions in real time.',
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'Flask'],
    category: 'AI / ML',
    accent: 'from-violet-500/30 via-fuchsia-500/10 to-transparent',
  },
  {
    title: 'Weather App',
    description: 'Responsive real-time weather forecasting experience powered by external weather APIs.',
    technologies: ['React', 'REST API', 'Tailwind CSS'],
    category: 'Frontend',
    accent: 'from-sky-500/30 via-cyan-500/10 to-transparent',
  },
  {
    title: 'College Management System',
    description: 'A focused desktop system for managing student profiles and academic records efficiently.',
    technologies: ['Python'],
    category: 'Software',
    accent: 'from-emerald-500/30 via-green-500/10 to-transparent',
  },
  {
    title: 'Terrace Gardening',
    description: 'An informative gardening website with clear plant-care guidance and practical growing resources.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    category: 'Frontend',
    accent: 'from-lime-500/30 via-emerald-500/10 to-transparent',
  },
  {
    title: 'Tic Tac Toe',
    description: 'A polished, interactive browser game with responsive layouts and straightforward game logic.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    category: 'Frontend',
    accent: 'from-rose-500/30 via-red-500/10 to-transparent',
  },
  {
    title: 'CRM Management System',
    description: 'A business operations workspace for managing leads, customers, tasks, and daily relationships.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    category: 'Full Stack',
    accent: 'from-blue-500/30 via-indigo-500/10 to-transparent',
  },
  {
    title: 'Satellite Project',
    description: 'A modern project exploring satellite-related data visualization and interactive technology concepts.',
    technologies: ['Data Visualization', 'Web'],
    category: 'Featured',
    github: 'https://github.com/Devchaudhary33/Satellite-Project',
    accent: 'from-purple-500/30 via-blue-500/10 to-transparent',
  },
] as const

export const achievements = [
  'Completed multiple web development internships',
  'Developed full-stack applications with modern technologies',
  'Built AI and machine-learning based projects',
  'Strong problem-solving and software development foundation',
] as const
