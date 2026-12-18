import { createElement, type CSSProperties, type HTMLAttributes } from 'react'
import { cn } from '../../utils/cn'
import { getTechnologyColor, getTechnologyIcon } from '../../utils/iconRegistry'

interface TechBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  name: string
  layout?: 'inline' | 'stacked'
}

export function TechBadge({ name, layout = 'inline', className, ...props }: TechBadgeProps) {
  const Icon = getTechnologyIcon(name)
  const color = getTechnologyColor(name)
  const style = {
    ...props.style,
    ...(color ? { '--skill-brand-color': color } : {}),
  } as CSSProperties

  return (
    <span className={cn('tech-badge', `tech-badge--${layout}`, className)} data-technology={name} {...props} style={style}>
      {Icon && createElement(Icon, { size: 18, 'aria-hidden': true })}
      <span className="tech-badge__label">{name}</span>
    </span>
  )
}
