import { Building2, CalendarDays, MapPin } from 'lucide-react'
import type { ExperienceItem } from '../../types/portfolio.types'

interface ExperienceCardProps {
  experience: ExperienceItem
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <article className="glass-card experience-card">
      <div className="experience-card__brand" aria-hidden="true">
        <span className="experience-card__brand-icon">
          <Building2 />
        </span>
      </div>
      <span className="experience-card__divider" aria-hidden="true" />
      <div className="experience-card__content">
        <header className="experience-card__header">
          <h3>{experience.company}</h3>
          <div className="experience-card__meta">
            <span><CalendarDays aria-hidden="true" />{experience.duration}</span>
            <span className="experience-card__meta-divider" aria-hidden="true" />
            <span><MapPin aria-hidden="true" />{experience.location}</span>
          </div>
        </header>
        <p className="experience-card__summary">{experience.summary}</p>
        <ul className="experience-card__contributions">
          {experience.contributions.map((contribution) => (
            <li key={contribution}>{contribution}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
