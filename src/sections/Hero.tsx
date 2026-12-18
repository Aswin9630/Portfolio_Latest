import '../styles/hero.css'
import { portfolioData } from '../data/portfolio.data'
import { Container } from '../components/common/Container'
import { Button } from '../components/common/Button'
import { ResumeButton } from '../components/common/ResumeButton'
import { SocialLinks } from '../components/common/SocialLinks'
import { HeroProfileCard } from '../components/common/HeroProfileCard'
import { scrollToPortfolioTarget } from '../utils/portfolioScroll'
import type { MouseEvent } from 'react'

export function Hero() {
  const { personal } = portfolioData
  const portrait = personal.profileImages.light
  const projectsLink = portfolioData.navigation.find(({ href }) => href === '#projects')

  const handleProjectsClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!projectsLink) return
    event.preventDefault()
    scrollToPortfolioTarget(projectsLink.href)
    document.getElementById(projectsLink.href.slice(1))?.focus({ preventScroll: true })
  }

  return (
    <section className="platinum-hero" aria-labelledby="hero-title">
      <div className="platinum-hero__ribbon-field" aria-hidden="true">
        <svg className="platinum-hero__ribbons" viewBox="0 0 1440 760" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id="hero-platinum-ribbon" x1="0" y1="0" x2="1" y2="0.3">
              <stop className="platinum-hero__stop-dark" offset="0" stopOpacity="0.16" />
              <stop className="platinum-hero__stop-highlight" offset="0.18" stopOpacity="0.94" />
              <stop className="platinum-hero__stop-mid" offset="0.34" stopOpacity="0.72" />
              <stop className="platinum-hero__stop-highlight" offset="0.5" stopOpacity="0.98" />
              <stop className="platinum-hero__stop-dark" offset="0.67" stopOpacity="0.74" />
              <stop className="platinum-hero__stop-highlight" offset="0.82" stopOpacity="0.96" />
              <stop className="platinum-hero__stop-dark" offset="1" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id="hero-platinum-highlight" x1="0" y1="0" x2="1" y2="0">
              <stop className="platinum-hero__stop-highlight" offset="0" stopOpacity="0" />
              <stop className="platinum-hero__stop-highlight" offset="0.28" stopOpacity="0.92" />
              <stop className="platinum-hero__stop-champagne" offset="0.49" stopOpacity="0.75" />
              <stop className="platinum-hero__stop-highlight" offset="0.7" stopOpacity="0.9" />
              <stop className="platinum-hero__stop-highlight" offset="1" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g className="platinum-hero__ribbon platinum-hero__ribbon--primary" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path className="platinum-hero__ribbon-shadow" d="M-80 610 C150 520 285 584 455 638 C635 695 790 672 944 589 C1102 504 1272 493 1520 566" />
            <path className="platinum-hero__ribbon-body" d="M-80 610 C150 520 285 584 455 638 C635 695 790 672 944 589 C1102 504 1272 493 1520 566" />
            <path className="platinum-hero__ribbon-glint" d="M-80 603 C150 513 285 577 455 631 C635 688 790 665 944 582 C1102 497 1272 486 1520 559" />
          </g>
          <g className="platinum-hero__ribbon platinum-hero__ribbon--secondary" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path className="platinum-hero__ribbon-shadow" d="M-80 681 C188 612 302 670 500 704 C703 739 875 696 1029 641 C1204 578 1344 596 1512 636" />
            <path className="platinum-hero__ribbon-body" d="M-80 681 C188 612 302 670 500 704 C703 739 875 696 1029 641 C1204 578 1344 596 1512 636" />
            <path className="platinum-hero__ribbon-glint" d="M-80 675 C188 606 302 664 500 698 C703 733 875 690 1029 635 C1204 572 1344 590 1512 630" />
          </g>
        </svg>
      </div>

      <Container size="wide" className="platinum-hero__container">
        <div className="platinum-hero__copy">
          <p className="platinum-hero__role">
            <span className="platinum-hero__role-mark" aria-hidden="true" />
            {personal.designation}
          </p>
          <h1 id="hero-title" className="platinum-hero__title text-platinum" data-hero-shine={personal.name}>{personal.name}</h1>
          <p className="platinum-hero__introduction">{personal.heroIntroduction}</p>
          <div className="platinum-hero__actions">
            <ResumeButton compact />
            {projectsLink && (
              <Button href={projectsLink.href} variant="secondary" onClick={handleProjectsClick}>
                View Projects
              </Button>
            )}
          </div>
          <SocialLinks />
        </div>

        <div className="platinum-hero__visual">
          {portrait && <HeroProfileCard portrait={portrait} name={personal.name} designation={personal.designation} />}
        </div>
      </Container>
    </section>
  )
}
