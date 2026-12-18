import { portfolioData } from '../../data/portfolio.data'
import type { MouseEvent } from 'react'
import akPlatinumLogo from '../../assets/images/logos/ak-platinum-letters-only.webp'

interface AKLogoProps {
  onActivate?: (event: MouseEvent<HTMLAnchorElement>) => void
}

export function AKLogo({ onActivate }: AKLogoProps) {
  return (
    <a
      className="ak-logo"
      href="#top"
      aria-label={`${portfolioData.personal.name} — Home`}
      onClick={onActivate}
    >
      <img
        className="ak-logo__image"
        src={akPlatinumLogo}
        alt=""
        width="520"
        height="323"
        loading="eager"
        decoding="async"
        draggable="false"
      />
    </a>
  )
}
