import { useRef } from 'react'
import { portfolioData } from '../data/portfolio.data'
import { EducationCard } from '../components/common/EducationCard'
import { useSectionReveals } from '../hooks/useSectionReveals'
import '../styles/education.css'

const educationReveals = [
  { selector: '.education-section__heading' },
  { selector: '[data-education-card]', trigger: '.education-timeline', stagger: 0.12, y: 22, scale: 0.985 },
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
          <h2 id="education-title">{educationSection.heading}</h2>
          <p className="education-section__subtitle">{educationSection.subtitle}</p>
        </header>

        <div className="education-timeline">
          <span className="education-timeline__wire" aria-hidden="true" />
          {education.map((item, index) => (
            <EducationCard education={item} index={index} key={item.institution} />
          ))}
        </div>
      </div>
    </section>
  )
}
