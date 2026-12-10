import { useRef } from 'react'
import { SkillDepthBackground } from '../components/common/SkillDepthBackground'
import { SkillDepthLayer } from '../components/common/SkillDepthLayer'
import { portfolioData } from '../data/portfolio.data'
import { useSkillsDepthAnimation } from '../hooks/useSkillsDepthAnimation'
import '../styles/skills.css'

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null)
  const { skills } = portfolioData
  useSkillsDepthAnimation({
    sectionRef,
    categoryCount: skills.categories.length,
  })

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="portfolio-section skills-section skills-depth"
      aria-labelledby="skills-title"
    >
      <SkillDepthBackground />
      <div className="skills-depth__inner">
        <header className="skills-depth__heading">
          <p className="skills-depth__eyebrow"><span />Skills<span /></p>
          <h2 id="skills-title">{skills.heading}</h2>
          <p className="skills-depth__subtitle">{skills.subtitle}</p>
        </header>

        <div className="skills-depth__viewport" data-skill-viewport>
          {skills.categories.map((category, index) => (
            <SkillDepthLayer category={category} index={index} key={category.name} />
          ))}
        </div>

      </div>
    </section>
  )
}
