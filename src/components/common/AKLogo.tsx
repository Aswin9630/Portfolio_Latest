import { portfolioData } from '../../data/portfolio.data'
import type { MouseEvent } from 'react'

interface AKLogoProps {
  onActivate?: (event: MouseEvent<HTMLAnchorElement>) => void
}

export function AKLogo({ onActivate }: AKLogoProps) {
  return (
    <a
      className="ak-logo"
      href="#top"
      aria-label={`${portfolioData.personal.name} — back to top`}
      onClick={onActivate}
    >
      <svg viewBox="0 0 150 78" role="img" aria-hidden="true" focusable="false">
        <text className="ak-logo__letter ak-logo__letter--a" x="13" y="62">A</text>
        <text className="ak-logo__letter ak-logo__letter--k" x="58" y="62">K</text>
        <path className="ak-logo__stroke" d="M7 66 C32 49 68 37 136 25" />
      </svg>
    </a>
  )
}
