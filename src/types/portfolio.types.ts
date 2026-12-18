import type { ComponentType, SVGProps } from 'react'

export type Theme = 'dark' | 'light'

export interface SocialLink {
  label: string
  href: string
  icon: string
  isTemporary: boolean
}

export interface ProjectLink {
  url: string
  isTemporary: boolean
}

export interface ProjectRepository {
  label: string
  url: string
}

export interface NavigationItem {
  label: string
  href: string
}

export interface ProfileImages {
  dark: string | null
  light: string | null
}

export interface PersonalInfo {
  name: string
  designation: string
  experienceYears: number
  location: string
  heroIntroduction: string
  profileImages: ProfileImages
  resumeUrl: string
  resumeFilename: string
  resumeLabel: string
  resumeMobileLabel: string
  socialLinks: SocialLink[]
}

export interface ExperienceItem {
  company: string
  role: string
  duration: string
  location: string
  summary: string
  contributions: string[]
}

export interface SkillCategory {
  name: string
  icon: string
  fullWidth?: boolean
  items: string[]
}

export interface SkillsContent {
  heading: string
  mobileHeading: string
  subtitle: string
  categories: SkillCategory[]
}

export interface ProjectMetric {
  value: string
  label: string
  icon: string
}

export interface ProjectItem {
  name: string
  description: string
  features: string[]
  metrics?: ProjectMetric[]
  technologies: string[]
  liveUrl: ProjectLink
  repositories: ProjectRepository[]
  image: string
  imageAlt: string
  imageType: 'illustration' | 'screenshot'
  imageWidth: number
  imageHeight: number
  imageFallbackIcon: string
}

export interface EducationItem {
  institution: string
  icon: string
  illustration: string
  illustrationWidth: number
  illustrationHeight: number
  qualification: string
  specialization?: string
  location: string
  cgpa: string
}

export interface AboutContent {
  eyebrow: string
  heading: string
  headingHighlight: string
  bioHeading: string
  paragraphs: string[]
  careerTransition: {
    heading: string
    paragraphs: string[]
  }
  whatDrivesMe: {
    heading: string
    paragraphs: string[]
  }
  closingQuote: string
  illustrations: {
    study: string
    studyWidth: number
    studyHeight: number
    careerTransition: string
    careerTransitionWidth: number
    careerTransitionHeight: number
    purpose: string
    purposeWidth: number
    purposeHeight: number
  }
}

export interface ContactContent {
  heading: string
  subtitle: string
  formHeading: string
  fields: string[]
  fieldPlaceholders: {
    name: string
    email: string
    message: string
  }
  sendingLabel: string
  reachOutLabel: string
  submitLabel: string
  email: string
  linkedIn: ProjectLink
}

export interface PortfolioData {
  personal: PersonalInfo
  navigation: NavigationItem[]
  experience: ExperienceItem[]
  skills: SkillsContent
  projects: {
    heading: string
    subtitle: string
    items: ProjectItem[]
  }
  education: EducationItem[]
  educationSection: {
    heading: string
    subtitle: string
  }
  about: AboutContent
  contact: ContactContent
}

export type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>
