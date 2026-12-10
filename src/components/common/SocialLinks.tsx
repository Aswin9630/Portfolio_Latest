import { portfolioData } from '../../data/portfolio.data'
import { socialIconRegistry } from '../../utils/iconRegistry'

export function SocialLinks() {
  const availableLinks = portfolioData.personal.socialLinks.filter((link) => link.href)
  if (availableLinks.length === 0) return null

  return (
    <nav className="social-links" aria-label="Social links">
      {availableLinks.map(({ label, href, icon, isTemporary }) => {
        const Icon = socialIconRegistry[icon]
        if (!Icon || !href) return null
        return (
          <a
            key={label}
            href={href}
            aria-label={isTemporary ? `${label} (temporary link)` : label}
            title={isTemporary ? `${label} (temporary link)` : label}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
          >
            <Icon aria-hidden="true" />
          </a>
        )
      })}
    </nav>
  )
}
