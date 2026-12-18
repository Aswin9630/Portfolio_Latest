import { TechBadge } from './TechBadge'
import type { SkillCategory } from '../../types/portfolio.types'

interface SkillDepthLayerProps {
  category: SkillCategory
  index: number
}

export function SkillDepthLayer({ category, index }: SkillDepthLayerProps) {
  const headingId = `skill-chapter-${index + 1}`

  return (
    <article className="skills-depth__layer" data-skill-layer aria-labelledby={headingId}>
      <div className="skills-depth__layer-content">
        <header className="skills-depth__chapter-heading">
          <p className="skills-depth__chapter">Chapter {String(index + 1).padStart(2, '0')}</p>
          <h3 id={headingId}>{category.name}</h3>
        </header>
        <div className="skills-depth__technologies" data-count={category.items.length} role="list" aria-label={`${category.name} technologies`}>
          {category.items.map((technology) => (
            <TechBadge
              className="skills-depth__technology"
              key={technology}
              name={technology}
              role="listitem"
            />
          ))}
        </div>
      </div>
    </article>
  )
}
