import { CalendarDays, MapPin } from 'lucide-react'
import type { ExperienceItem } from '../../types/portfolio.types'

interface ExperienceCardProps {
  experience: ExperienceItem
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <article className="glass-card glass-card--frosted experience-card" data-experience-card>
      <header className="experience-card__header">
        <div className="experience-card__identity">
          <h3>{experience.company}</h3>
          <p className="experience-card__role">{experience.role}</p>
        </div>
        <span className="experience-card__period" data-experience-period>
          <CalendarDays aria-hidden="true" />
          {experience.duration}
        </span>
      </header>

      <p className="experience-card__location">
        <MapPin aria-hidden="true" />
        {experience.location}
      </p>
      <p className="experience-card__summary">{experience.summary}</p>
      <ul className="experience-card__contributions">
        {experience.contributions.map((contribution) => (
          <li key={contribution}>{contribution}</li>
        ))}
      </ul>

    </article>
  )
}
