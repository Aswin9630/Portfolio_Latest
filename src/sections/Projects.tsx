import { useRef } from 'react'
import { ProjectCard } from '../components/common/ProjectCard'
import { portfolioData } from '../data/portfolio.data'
import { useSectionReveals } from '../hooks/useSectionReveals'
import '../styles/projects.css'

const projectsReveals = [
  { selector: '.projects-section__heading' },
  { selector: '.project-card__visual', y: 18, scale: 0.985 },
  { selector: '.project-card__body', y: 18 },
] as const

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  useSectionReveals(sectionRef, projectsReveals)
  const { projects } = portfolioData

  return (
    <section ref={sectionRef} id="projects" className="portfolio-section projects-section" aria-labelledby="projects-title">
      <div className="projects-section__ambient" aria-hidden="true" />
      <div className="projects-section__inner">
        <header className="projects-section__heading">
          <p className="projects-section__eyebrow"><span />Projects<span /></p>
          <h2 id="projects-title">{projects.heading}</h2>
          <p className="projects-section__subtitle">{projects.subtitle}</p>
        </header>
        <div className="projects-list">
          {projects.items.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
