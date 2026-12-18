import type { HTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'default' | 'wide'
}

export function Container({ size = 'default', className, ...props }: ContainerProps) {
  return <div className={cn('container-shell', size === 'wide' && 'container-shell--wide', className)} {...props} />
}
