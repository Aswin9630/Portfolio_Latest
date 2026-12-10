import type { ReactNode } from 'react'
import { PortfolioEntrance } from '../animations/PortfolioEntrance'
import { ScrollRuntime } from '../animations/ScrollRuntime'

export function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell" id="top">
      <ScrollRuntime />
      <PortfolioEntrance />
      {children}
    </div>
  )
}
