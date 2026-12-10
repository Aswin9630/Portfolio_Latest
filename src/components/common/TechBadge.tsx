import type { CSSProperties, HTMLAttributes } from 'react'
import { cn } from '../../utils/cn'
import { getTechnologyColor, getTechnologyIcon } from '../../utils/iconRegistry'

interface TechBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  name: string
}

export function TechBadge({ name, className, ...props }: TechBadgeProps) {
  const Icon = getTechnologyIcon(name)
  const color = getTechnologyColor(name)
  const style = {
    ...props.style,
    ...(color ? { '--skill-brand-color': color } : {}),
  } as CSSProperties

  return (
    <span className={cn('tech-badge', className)} data-technology={name} {...props} style={style}>
      {Icon && <Icon size={16} aria-hidden="true" />}
      {name}
    </span>
  )
}
