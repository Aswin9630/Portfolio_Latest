import { useRef } from 'react'
import { GraduationCap } from 'lucide-react'
import { EducationCard } from '../components/common/EducationCard'
import { portfolioData } from '../data/portfolio.data'
import { useSectionReveals } from '../hooks/useSectionReveals'

const educationReveals = [
  { selector: '.education-section__heading' },
  { selector: '.education-timeline__item', trigger: '.education-timeline', stagger: 0.12, y: 22 },
] as const

export function Education() {
  const sectionRef = useRef<HTMLElement>(null)
  useSectionReveals(sectionRef, educationReveals)
  const { education, educationSection } = portfolioData

  return (
    <section ref={sectionRef} id="education" className="portfolio-section education-section" aria-labelledby="education-title">
      <div className="education-section__ambient" aria-hidden="true" />
      <div className="education-section__inner">
        <header className="education-section__heading">
          <p className="education-section__eyebrow"><span />Education<span /></p>
          <h2 id="education-title">My <span>Education</span></h2>
          <p className="education-section__subtitle">{educationSection.subtitle}</p>
        </header>

        <div className="education-timeline">
          <span className="education-timeline__rail" aria-hidden="true" />
          <span className="education-timeline__start" aria-hidden="true"><GraduationCap /></span>
          {education.map((item) => (
            <div className="education-timeline__item" key={item.institution}>
              <span className="education-timeline__node" aria-hidden="true" />
              <EducationCard education={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
