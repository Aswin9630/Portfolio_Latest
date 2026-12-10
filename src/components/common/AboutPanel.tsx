import type { ReactNode } from 'react'

interface AboutPanelProps {
  heading: string
  icon: ReactNode
  className?: string
  children: ReactNode
}

export function AboutPanel({ heading, icon, className = '', children }: AboutPanelProps) {
  return (
    <article className={`glass-card about-panel ${className}`}>
      <header className="about-panel__heading">
        <span className="about-panel__icon" aria-hidden="true">{icon}</span>
        <h3>{heading}</h3>
      </header>
      <div className="about-panel__content">{children}</div>
    </article>
  )
}
