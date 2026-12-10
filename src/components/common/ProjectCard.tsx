import { getProjectIcon, projectMetricIconRegistry } from '../../utils/iconRegistry'
import type { ProjectItem } from '../../types/portfolio.types'
import { ProjectDestinationButtons } from './ProjectDestinationButtons'
import { ProjectPreviewImage } from './ProjectPreviewImage'
import { ProjectTechnologyStack } from './ProjectTechnologyStack'

interface ProjectCardProps {
  project: ProjectItem
}

export function ProjectCard({ project }: ProjectCardProps) {
  const ProjectIcon = getProjectIcon(project.imageFallbackIcon)

  return (
    <article className="glass-card project-card">
      <div className="project-card__visual">
        <div className="project-laptop" aria-label={`${project.name} preview displayed on a laptop`}>
          <div className="project-laptop__bezel">
            <ProjectPreviewImage src={project.image} alt={project.imageAlt} fallbackIcon={project.imageFallbackIcon} />
          </div>
          <div className="project-laptop__base" aria-hidden="true" />
        </div>
      </div>

      <div className="project-card__body">
        <header className="project-card__header">
          <span className="project-card__icon" aria-hidden="true">
            {ProjectIcon && <ProjectIcon />}
          </span>
          <h3>{project.name}</h3>
        </header>
        <p className="project-card__description">{project.description}</p>

        <ul className="project-card__features">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        {project.metrics && project.metrics.length > 0 && (
          <ul className="project-card__metrics" aria-label={`${project.name} metrics`}>
            {project.metrics.map((metric) => {
              const MetricIcon = projectMetricIconRegistry[metric.icon]
              return (
                <li key={`${metric.value}-${metric.label}`}>
                  {MetricIcon && <MetricIcon aria-hidden="true" />}
                  <span><strong>{metric.value}</strong><small>{metric.label}</small></span>
                </li>
              )
            })}
          </ul>
        )}

        <ProjectTechnologyStack technologies={project.technologies} />
        <ProjectDestinationButtons repositories={project.repositories} />
      </div>
    </article>
  )
}
