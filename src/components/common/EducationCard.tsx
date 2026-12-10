import { BookOpen, GraduationCap, Landmark, MapPin } from 'lucide-react'
import type { EducationItem } from '../../types/portfolio.types'
import { getEducationIcon } from '../../utils/iconRegistry'

interface EducationCardProps {
  education: EducationItem
}

export function EducationCard({ education }: EducationCardProps) {
  const InstitutionIcon = getEducationIcon(education.icon) ?? BookOpen

  return (
    <article className="glass-card education-card">
      <span className="education-card__institution-icon" aria-hidden="true">
        <InstitutionIcon />
      </span>
      <span className="education-card__divider" aria-hidden="true" />
      <div className="education-card__content">
        <h3>{education.institution}</h3>
        <p className="education-card__qualification">
          <span>{education.qualification}</span>
          {education.specialization && <><i aria-hidden="true" />{education.specialization}</>}
        </p>
        <p className="education-card__location"><MapPin aria-hidden="true" />{education.location}</p>
        <p className="education-card__cgpa">
          <GraduationCap aria-hidden="true" />
          <strong>CGPA: {education.cgpa}</strong>
        </p>
      </div>
      <div className="education-card__campus" aria-hidden="true"><Landmark /></div>
    </article>
  )
}
