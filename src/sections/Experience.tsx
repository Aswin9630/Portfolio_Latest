import { useRef } from 'react'
import { BriefcaseBusiness } from 'lucide-react'
import { ExperienceCard } from '../components/common/ExperienceCard'
import { portfolioData } from '../data/portfolio.data'
import { useSectionReveals } from '../hooks/useSectionReveals'

const experienceReveals = [
  { selector: '.experience-section__heading' },
  { selector: '.experience-timeline__item', trigger: '.experience-timeline', stagger: 0.14, y: 24 },
] as const

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  useSectionReveals(sectionRef, experienceReveals)

  return (
    <section ref={sectionRef} id="experience" className="portfolio-section experience-section" aria-labelledby="experience-title">
      <div className="experience-section__ambient" aria-hidden="true" />
      <div className="experience-section__inner">
        <header className="experience-section__heading">
          <p className="experience-section__eyebrow"><span />Experience<span /></p>
          <div className="experience-section__mobile-title">
            <span className="experience-section__heading-icon"><BriefcaseBusiness aria-hidden="true" /></span>
            <h2 id="experience-title">Experience</h2>
          </div>
          <h2 className="experience-section__desktop-title">Work <span>Experience</span></h2>
          <span className="experience-section__mobile-rule" aria-hidden="true" />
        </header>

        <div className="experience-timeline">
          <span className="experience-timeline__rail" aria-hidden="true" />
          {portfolioData.experience.map((experience) => (
            <div className="experience-timeline__item" key={experience.company}>
              <span className="experience-timeline__node" aria-hidden="true" />
              <ExperienceCard experience={experience} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
