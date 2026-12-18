import { useState, type ReactNode } from 'react'

interface AboutPanelProps {
  heading: string
  icon: ReactNode
  className?: string
  children: ReactNode
  illustration: string
  illustrationWidth: number
  illustrationHeight: number
  illustrationClassName?: string
}

export function AboutPanel({ heading, icon, className = '', children, illustration, illustrationWidth, illustrationHeight, illustrationClassName = '' }: AboutPanelProps) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className={`glass-card about-panel ${className}`}>
      <header className="about-panel__heading">
        <span className="about-panel__icon" aria-hidden="true">{icon}</span>
        <h3>{heading}</h3>
      </header>
      {!imageFailed && (
        <div className={`about-panel__visual ${illustrationClassName}`} aria-hidden="true">
          <img
            src={illustration}
            width={illustrationWidth}
            height={illustrationHeight}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        </div>
      )}
      <div className="about-panel__content">{children}</div>
    </article>
  )
}
