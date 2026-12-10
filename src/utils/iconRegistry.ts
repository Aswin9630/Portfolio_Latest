import type { ComponentType } from 'react'
import {
  BadgeCheck,
  BookOpen,
  BrainCircuit,
  CloudCog,
  Code2,
  Database,
  Fingerprint,
  FlaskConical,
  Gauge,
  Hotel,
  IdCard,
  Landmark,
  Monitor,
  Mail,
  Network,
  Server,
  School,
  ShieldCheck,
  UsersRound,
  WalletCards,
} from 'lucide-react'
import { FaAws, FaGithub, FaLinkedinIn } from 'react-icons/fa'
import {
  SiCloudflare,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub as SiGithubBrand,
  SiGooglechrome,
  SiGooglegemini,
  SiHtml5,
  SiJest,
  SiJavascript,
  SiLeetcode,
  SiMongodb,
  SiNodedotjs,
  SiNginx,
  SiPm2,
  SiPostgresql,
  SiPostman,
  SiRazorpay,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiRedis,
  SiRedux,
  SiRender,
  SiSocketdotio,
  SiStripe,
  SiTailwindcss,
  SiTestinglibrary,
  SiTypescript,
  SiVite,
  SiVitest,
} from 'react-icons/si'

export type PortfolioIcon = ComponentType<{
  size?: number
  className?: string
  'aria-hidden'?: boolean | 'true' | 'false'
}>

export const socialIconRegistry: Record<string, PortfolioIcon> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  leetcode: SiLeetcode,
  namastedev: Code2,
  email: Mail,
}

export const technologyIconRegistry: Record<string, PortfolioIcon> = {
  'JavaScript': SiJavascript,
  'TypeScript': SiTypescript,
  'HTML5': SiHtml5,
  'CSS3': SiCss,
  'React.js': SiReact,
  'Redux Toolkit': SiRedux,
  'Tailwind CSS': SiTailwindcss,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  'REST APIs': CloudCog,
  'JWT Authentication': ShieldCheck,
  'JWT': ShieldCheck,
  'PostgreSQL': SiPostgresql,
  'MongoDB': SiMongodb,
  'Redis': SiRedis,
  'AWS EC2': FaAws,
  'AWS S3': FaAws,
  'Nginx': SiNginx,
  'Cloudflare': SiCloudflare,
  'PM2': SiPm2,
  'Git': SiGit,
  'GitHub': SiGithubBrand,
  'Vite': SiVite,
  'Razorpay': SiRazorpay,
  'Gemini API': SiGooglegemini,
  'OpenAI API': BrainCircuit,
  'GST API': BadgeCheck,
  'PAN API': IdCard,
  'Aadhaar Verification API': Fingerprint,
  'Jest': SiJest,
  'React Testing Library': SiTestinglibrary,
  'Vitest': SiVitest,
  'Playwright': Monitor,
  'Postman': SiPostman,
  'Chrome DevTools': SiGooglechrome,
  'AWS SES': FaAws,
  'Socket.IO': SiSocketdotio,
  'React Query': SiReactquery,
  'React Hook Form': SiReacthookform,
  'Stripe': SiStripe,
  'Render': SiRender,
}

export const skillCategoryIconRegistry: Record<string, PortfolioIcon> = {
  code: Code2,
  frontend: Monitor,
  backend: Server,
  database: Database,
  cloud: CloudCog,
  payments: WalletCards,
  tools: FlaskConical,
}

export const projectIconRegistry: Record<string, PortfolioIcon> = {
  hotel: Hotel,
  networking: Network,
}

export const projectMetricIconRegistry: Record<string, PortfolioIcon> = {
  users: UsersRound,
  performance: Gauge,
  uptime: ShieldCheck,
}

export const educationIconRegistry: Record<string, PortfolioIcon> = {
  university: Landmark,
  school: School,
  book: BookOpen,
}

export const technologyColorRegistry: Record<string, string> = {
  'JavaScript': '#f7df1e',
  'TypeScript': '#3178c6',
  'HTML5': '#e34f26',
  'CSS3': '#1572b6',
  'React.js': '#61dafb',
  'Redux Toolkit': '#764abc',
  'Tailwind CSS': '#06b6d4',
  'Node.js': '#5fa04e',
  'Express.js': '#d7d2c9',
  'PostgreSQL': '#4169e1',
  'MongoDB': '#47a248',
  'Redis': '#dc382d',
  'AWS EC2': '#ff9900',
  'AWS S3': '#ff9900',
  'Nginx': '#009639',
  'Cloudflare': '#f38020',
  'PM2': '#6d46d9',
  'Git': '#f05032',
  'GitHub': '#f0eee9',
  'Vite': '#bd34fe',
  'Razorpay': '#2b84ea',
  'Gemini API': '#8e75ff',
  'OpenAI API': '#e8e2d8',
  'GST API': '#d39a34',
  'PAN API': '#5271c7',
  'Aadhaar Verification API': '#e66f24',
  'Jest': '#c63d4b',
  'React Testing Library': '#e45b57',
  'Vitest': '#a8c644',
  'Playwright': '#45ba4b',
  'Postman': '#ff6c37',
  'Chrome DevTools': '#4285f4',
  'AWS SES': '#ff9900',
  'Socket.IO': '#d7d2c9',
  'JWT': '#e8b84f',
  'React Query': '#ff4154',
  'React Hook Form': '#ec5990',
  'Stripe': '#635bff',
  'Render': '#e8e2d8',
}

export function getTechnologyIcon(name: string): PortfolioIcon | undefined {
  return technologyIconRegistry[name]
}

export function getTechnologyColor(name: string): string | undefined {
  return technologyColorRegistry[name]
}

export function getProjectIcon(name: string): PortfolioIcon | undefined {
  return projectIconRegistry[name]
}

export function getEducationIcon(name: string): PortfolioIcon | undefined {
  return educationIconRegistry[name]
}
