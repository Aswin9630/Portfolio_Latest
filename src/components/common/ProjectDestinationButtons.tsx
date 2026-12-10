import { FaGithub } from 'react-icons/fa'
import type { ProjectRepository } from '../../types/portfolio.types'
import { Button } from './Button'

interface ProjectDestinationButtonsProps {
  repositories: ProjectRepository[]
}

export function ProjectDestinationButtons({ repositories }: ProjectDestinationButtonsProps) {
  return (
    <div className="project-destinations">
      {repositories.map((repository) => (
        <div className="project-destination" key={repository.url}>
          <Button href={repository.url} target="_blank" rel="noopener noreferrer">
            <FaGithub aria-hidden="true" />
            {repository.label}
          </Button>
        </div>
      ))}
    </div>
  )
}
