import type { HTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  surface?: 'frosted' | 'elevated' | 'pearl'
  interactive?: boolean
}

export function GlassCard({ surface = 'frosted', interactive = false, className, ...props }: GlassCardProps) {
  return (
    <div
      className={cn('glass-card', `glass-card--${surface}`, interactive && 'glass-card--interactive', className)}
      {...props}
    />
  )
}
