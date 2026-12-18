import { createElement } from 'react'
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
      <header className="project-card__intro project-card__body">
        <div className="project-card__header">
          <span className="project-card__icon" aria-hidden="true">
            {ProjectIcon && createElement(ProjectIcon)}
          </span>
          <h3>{project.name}</h3>
        </div>
        <p className="project-card__description">{project.description}</p>
      </header>

      <div className="project-card__visual">
        <ProjectPreviewImage
          src={project.image}
          alt={project.imageAlt}
          imageType={project.imageType}
          fallbackIcon={project.imageFallbackIcon}
          width={project.imageWidth}
          height={project.imageHeight}
        />
      </div>

      <div className="project-card__details project-card__body">
        <span className="project-card__divider" aria-hidden="true" />
        {project.metrics && project.metrics.length > 0 && (
          <ul className="project-card__metrics" aria-label={`${project.name} metrics`}>
            {project.metrics.map((metric) => {
              const MetricIcon = projectMetricIconRegistry[metric.icon]
              return (
                <li key={`${metric.value}-${metric.label}`}>
                  {MetricIcon && createElement(MetricIcon, { 'aria-hidden': true })}
                  <span><strong className="text-platinum">{metric.value}</strong><small>{metric.label}</small></span>
                </li>
              )
            })}
          </ul>
        )}
        <ul className="project-card__features">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <ProjectTechnologyStack technologies={project.technologies} />
        <ProjectDestinationButtons repositories={project.repositories} />
      </div>
    </article>
  )
}
