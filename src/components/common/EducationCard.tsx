import { GraduationCap, MapPin } from 'lucide-react'
import type { EducationItem } from '../../types/portfolio.types'

interface EducationCardProps {
  education: EducationItem
  index: number
}

export function EducationCard({ education, index }: EducationCardProps) {
  return (
    <article className="education-card" data-education-card>
      <span className="education-card__connector" aria-hidden="true" />
      <div className="education-card__surface">
        <span className="education-card__chapter">ACADEMIC RECORD | 0{index + 1}</span>
        <div className="education-card__artwork">
          <img
            src={education.illustration}
            alt={`${education.institution} 3D illustration`}
            width={education.illustrationWidth}
            height={education.illustrationHeight}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="education-card__details">
          <h3>{education.institution}</h3>
          <p className="education-card__qualification">
            {education.qualification}{education.specialization ? ` - ${education.specialization}` : ''}
          </p>
          <p className="education-card__location"><MapPin aria-hidden="true" />{education.location}</p>
          <p className="education-card__cgpa"><GraduationCap aria-hidden="true" /><span>CGPA</span><strong>{education.cgpa}</strong></p>
        </div>
      </div>
    </article>
  )
}
