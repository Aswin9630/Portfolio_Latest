import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  subtitle?: string
  id?: string
  icon?: ReactNode
  align?: 'center' | 'left'
  divider?: boolean
  className?: string
}

export function SectionHeading({ eyebrow, title, subtitle, id, icon, align = 'center', divider = false, className }: SectionHeadingProps) {
  return (
    <header className={cn('section-heading', `section-heading--${align}`, className)}>
      {eyebrow && <p className="section-heading__eyebrow">{icon && <span className="section-heading__icon" aria-hidden="true">{icon}</span>}{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
      {divider && <span className="metallic-divider" aria-hidden="true" />}
    </header>
  )
}
