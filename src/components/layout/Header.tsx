import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { useGSAP } from '@gsap/react'
import {
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Layers3,
  Mail,
  UserRound,
} from 'lucide-react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AKLogo } from '../common/AKLogo'
import { ResumeButton } from '../common/ResumeButton'
import { ThemeToggle } from '../common/ThemeToggle'
import { useTheme } from '../../context/ThemeContext'
import { portfolioData } from '../../data/portfolio.data'
import { scrollToPortfolioTarget } from '../animations/ScrollRuntime'

const navigationIcons = [
  BriefcaseBusiness,
  Layers3,
  Code2,
  GraduationCap,
  UserRound,
  Mail,
]

export function Header() {
  const { theme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState<string | null>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    const skillsIndex = portfolioData.navigation.findIndex(({ href }) => href === '#skills')
    let skillsPinActive = false
    const onSkillsPinState = (event: Event) => {
      const { active, direction } = (event as CustomEvent<{ active: boolean; direction: number }>).detail
      skillsPinActive = active
      if (active) {
        setActiveHref('#skills')
        return
      }

      const adjacent = direction >= 0
        ? portfolioData.navigation[skillsIndex + 1]
        : portfolioData.navigation[skillsIndex - 1]
      if (adjacent) setActiveHref(adjacent.href)
    }
    window.addEventListener('portfolio:skills-pin-state', onSkillsPinState)

    const triggers = portfolioData.navigation.flatMap(({ href }) => {
      // The Skills section owns a longer pinned range than its DOM height.
      // Its pin trigger publishes the active state so following sections do
      // not steal the menu underline while the chapter sequence is playing.
      if (href === '#skills') return []
      const section = document.getElementById(href.slice(1))
      if (!section) return []

      return [ScrollTrigger.create({
        trigger: section,
        start: 'top 38%',
        end: 'bottom 38%',
        onEnter: () => { if (!skillsPinActive) setActiveHref(href) },
        onEnterBack: () => { if (!skillsPinActive) setActiveHref(href) },
        onLeaveBack: () => {
          if (!skillsPinActive) setActiveHref((current) => current === href ? null : current)
        },
      })]
    })

    ScrollTrigger.refresh()
    const skillsPin = ScrollTrigger.getById('skills-depth-pin')
    if (skillsPin?.isActive) {
      onSkillsPinState(new CustomEvent('portfolio:skills-pin-state', {
        detail: { active: true, direction: skillsPin.direction },
      }))
    }

    return () => {
      window.removeEventListener('portfolio:skills-pin-state', onSkillsPinState)
      triggers.forEach((trigger) => trigger.kill())
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    navRef.current?.querySelector<HTMLAnchorElement>('a')?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  const handleNavigation = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    closeMenu()
    scrollToPortfolioTarget(href)
    const destination = document.getElementById(href.slice(1))
    destination?.focus({ preventScroll: true })
  }

  const handleLogo = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    closeMenu()
    scrollToPortfolioTarget('#top')
  }

  return (
    <header className={`site-header site-header--${theme}`} data-site-header>
      <div className="site-header__bar">
        <AKLogo onActivate={handleLogo} />

        <nav id="portfolio-section-navigation" ref={navRef} className={`site-nav${menuOpen ? ' site-nav--open' : ''}`} aria-label="Portfolio sections">
          {portfolioData.navigation.map(({ label, href }, index) => {
            const Icon = navigationIcons[index]
            const active = activeHref === href
            return (
              <a
                key={href}
                className={`site-nav__link${active ? ' is-active' : ''}`}
                href={href}
                aria-current={active ? 'location' : undefined}
                onClick={handleNavigation(href)}
              >
                {Icon && <Icon className="site-nav__icon" aria-hidden="true" />}
                <span>{label}</span>
              </a>
            )
          })}
        </nav>

        <div className="site-header__actions">
          <ResumeButton />
          <span className="site-header__divider" aria-hidden="true" />
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            className={`site-header__menu-button${menuOpen ? ' is-open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="portfolio-section-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="site-header__menu-glyph" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
