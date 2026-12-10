import { useId, useState } from 'react'
import { ChevronDown, Layers3 } from 'lucide-react'
import { TechBadge } from './TechBadge'

interface ProjectTechnologyStackProps {
  technologies: string[]
}

export function ProjectTechnologyStack({ technologies }: ProjectTechnologyStackProps) {
  const listId = useId()
  const [expanded, setExpanded] = useState(
    () => typeof window === 'undefined' || !window.matchMedia('(max-width: 760px)').matches,
  )

  return (
    <div className="project-stack">
      <button
        className="project-stack__toggle"
        type="button"
        aria-expanded={expanded}
        aria-controls={listId}
        onClick={() => setExpanded((current) => !current)}
      >
        <Layers3 aria-hidden="true" />
        <span>Tech Stack</span>
        <ChevronDown className="project-stack__toggle-indicator" aria-hidden="true" />
      </button>
      <div className="project-stack__items" id={listId} hidden={!expanded}>
        {technologies.map((technology) => (
          <TechBadge className="project-tech-badge" key={technology} name={technology} />
        ))}
      </div>
    </div>
  )
}
