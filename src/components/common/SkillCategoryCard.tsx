import type { SkillCategory } from '../../types/portfolio.types'
import { skillCategoryIconRegistry } from '../../utils/iconRegistry'
import { TechBadge } from './TechBadge'

interface SkillCategoryCardProps {
  category: SkillCategory
}

export function SkillCategoryCard({ category }: SkillCategoryCardProps) {
  const Icon = skillCategoryIconRegistry[category.icon]

  return (
    <article className={`glass-card skill-category${category.fullWidth ? ' skill-category--wide' : ''}`}>
      <header className="skill-category__heading">
        <span className="skill-category__icon" aria-hidden="true">
          {Icon && <Icon />}
        </span>
        <h3>{category.name}</h3>
      </header>
      <div className="skill-category__technologies">
        {category.items.map((technology) => (
          <TechBadge className="skill-technology" key={technology} name={technology} />
        ))}
      </div>
    </article>
  )
}
