import { useLayoutEffect, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import cargoFirstIllustration from '../assets/images/decorative/experience-cargofirst-logistics.webp'
import greenminceIllustration from '../assets/images/decorative/experience-greenmince-produce.webp'
import { Container } from '../components/common/Container'
import { ExperienceCard } from '../components/common/ExperienceCard'
import { SectionHeading } from '../components/common/SectionHeading'
import { portfolioData } from '../data/portfolio.data'
import { useSectionReveals } from '../hooks/useSectionReveals'
import '../styles/experience.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const experienceReveals = [
  { selector: '.experience-section__heading', y: 12 },
  { selector: '.experience-card', trigger: '.experience-timeline', stagger: 0.12, y: 16 },
] as const

const illustrations = [
  {
    src: cargoFirstIllustration,
    alt: '',
    width: 1536,
    height: 1024,
    className: 'experience-illustration--cargo',
  },
  {
    src: greenminceIllustration,
    alt: '',
    width: 1254,
    height: 1254,
    className: 'experience-illustration--produce',
  },
]

const round = (value: number) => Math.round(value * 100) / 100

function relativeRect(element: HTMLElement, ancestor: HTMLElement) {
  let left = 0
  let top = 0
  let current: HTMLElement | null = element

  while (current && current !== ancestor) {
    left += current.offsetLeft
    top += current.offsetTop
    current = current.offsetParent as HTMLElement | null
  }

  return {
    left,
    right: left + element.offsetWidth,
    top,
    centerY: top + element.offsetHeight / 2,
  }
}

function setPath(path: SVGPathElement | null, value: string) {
  path?.setAttribute('d', value)
}

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)

  useSectionReveals(sectionRef, experienceReveals)

  useLayoutEffect(() => {
    const timeline = timelineRef.current
    if (!timeline) return

    const svg = timeline.querySelector<SVGSVGElement>('.experience-timeline__ribbon')
    const baseShadow = timeline.querySelector<SVGPathElement>('[data-ribbon-shadow]')
    const baseBody = timeline.querySelector<SVGPathElement>('[data-ribbon-body]')
    const baseGlint = timeline.querySelector<SVGPathElement>('[data-ribbon-glint]')
    const animatedHighlight = timeline.querySelector<SVGPathElement>('[data-ribbon-highlight]')
    const connectors = Array.from(timeline.querySelectorAll<SVGPathElement>('[data-ribbon-connector]'))
    const nodes = Array.from(timeline.querySelectorAll<SVGGElement>('[data-timeline-node]'))
    const entries = Array.from(timeline.querySelectorAll<HTMLElement>('[data-experience-entry]'))
    const cards = Array.from(timeline.querySelectorAll<HTMLElement>('[data-experience-card]'))
    if (!svg || entries.length !== 2 || cards.length !== 2) return

    let lastSignature = ''
    let refreshFrame = 0

    const updateGeometry = () => {
      const width = timeline.clientWidth
      const height = timeline.clientHeight
      if (width <= 0 || height <= 0) return

      const mobile = window.matchMedia('(max-width: 63.999rem)').matches
      const firstCard = cards[0]
      const secondCard = cards[1]
      const firstEntry = entries[0]
      const secondEntry = entries[1]
      const firstPeriod = firstCard.querySelector<HTMLElement>('[data-experience-period]')
      const secondPeriod = secondCard.querySelector<HTMLElement>('[data-experience-period]')
      if (!firstPeriod || !secondPeriod) return
      const railInset = mobile
        ? Number.parseFloat(getComputedStyle(firstEntry).getPropertyValue('--experience-mobile-rail-inset'))
        : 0
      if (mobile && !Number.isFinite(railInset)) return

      const firstCardBounds = mobile
        ? { ...relativeRect(firstEntry, timeline), left: relativeRect(firstEntry, timeline).left + railInset }
        : relativeRect(firstCard, timeline)
      const secondCardBounds = mobile
        ? { ...relativeRect(secondEntry, timeline), left: relativeRect(secondEntry, timeline).left + railInset }
        : relativeRect(secondCard, timeline)
      const firstPeriodBounds = relativeRect(firstPeriod, timeline)
      const secondPeriodBounds = relativeRect(secondPeriod, timeline)
      const firstEntryBounds = relativeRect(firstEntry, timeline)
      const secondEntryBounds = relativeRect(secondEntry, timeline)
      const measurements = [
        width, height, railInset, firstCardBounds.left, firstCardBounds.right,
        secondCardBounds.left, secondCardBounds.right, firstPeriodBounds.centerY,
        secondPeriodBounds.centerY, firstEntryBounds.top, secondEntryBounds.top,
      ]
      if (measurements.some((measurement) => !Number.isFinite(measurement))) return

      const railX = mobile ? Math.max(10, firstCardBounds.left - 2.75 * 16) : width / 2
      const startY = firstPeriodBounds.centerY
      const endY = secondPeriodBounds.centerY
      const span = Math.max(0, endY - startY)
      const curve = mobile ? Math.min(20, width * 0.055) : Math.min(42, width * 0.034)
      const pathData = `M ${round(railX)} ${round(startY)} C ${round(railX + curve)} ${round(startY + span * 0.3)} ${round(railX - curve)} ${round(endY - span * 0.3)} ${round(railX)} ${round(endY)}`

      const firstNodeX = railX
      const secondNodeX = railX
      const connectorStartX = firstCardBounds.left
      const connectorEndX = mobile ? secondCardBounds.left : secondCardBounds.right
      const connectorStart = `M ${round(firstNodeX)} ${round(startY)} L ${round(connectorStartX)} ${round(startY)}`
      const connectorEnd = `M ${round(secondNodeX)} ${round(endY)} L ${round(connectorEndX)} ${round(endY)}`

      svg.setAttribute('viewBox', `0 0 ${round(width)} ${round(height)}`)
      ;[baseShadow, baseBody, baseGlint, animatedHighlight].forEach((path) => setPath(path, pathData))
      connectors.forEach((path) => {
        setPath(path, path.dataset.ribbonConnector?.startsWith('cargo') ? connectorStart : connectorEnd)
      })
      nodes[0]?.setAttribute('transform', `translate(${round(firstNodeX)} ${round(startY)})`)
      nodes[1]?.setAttribute('transform', `translate(${round(secondNodeX)} ${round(endY)})`)

      const signature = [width, height, firstEntryBounds.top, secondEntryBounds.top, startY, endY, railX]
        .map(round)
        .join(':')
      if (lastSignature && lastSignature !== signature) {
        window.cancelAnimationFrame(refreshFrame)
        refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh())
      }
      lastSignature = signature
    }

    updateGeometry()
    const observer = new ResizeObserver(updateGeometry)
    observer.observe(timeline)
    cards.forEach((card) => observer.observe(card))
    entries.forEach((entry) => observer.observe(entry))
    const illustrationsInTimeline = timeline.querySelectorAll<HTMLImageElement>('.experience-illustration img')
    illustrationsInTimeline.forEach((image) => {
      if (!image.complete) image.addEventListener('load', updateGeometry)
    })
    window.addEventListener('resize', updateGeometry, { passive: true })
    document.fonts?.ready.then(updateGeometry)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateGeometry)
      window.cancelAnimationFrame(refreshFrame)
      illustrationsInTimeline.forEach((image) => {
        image.removeEventListener('load', updateGeometry)
      })
    }
  }, [])

  useGSAP(() => {
    const timeline = timelineRef.current
    if (!timeline) return

    const cards = Array.from(timeline.querySelectorAll<HTMLElement>('[data-experience-card]'))
    const entries = Array.from(timeline.querySelectorAll<HTMLElement>('[data-experience-entry]'))
    const figures = Array.from(timeline.querySelectorAll<HTMLElement>('.experience-illustration'))
    const highlight = timeline.querySelector<SVGPathElement>('[data-ribbon-highlight]')
    const images = Array.from(timeline.querySelectorAll<HTMLImageElement>('.experience-illustration img'))
    if (!highlight || cards.length !== 2 || entries.length !== 2 || figures.length !== 2) return

    const media = gsap.matchMedia()
    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 64rem) and (hover: hover) and (pointer: fine)',
      desktopLayout: '(min-width: 64rem)',
    }, (context) => {
      const isFinePointerDesktop = context.conditions?.desktop
      const usesDesktopLayout = context.conditions?.desktopLayout
      gsap.fromTo(
        highlight,
        {
          strokeDasharray: () => `${highlight.getTotalLength()} ${highlight.getTotalLength()}`,
          strokeDashoffset: () => highlight.getTotalLength(),
        },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: usesDesktopLayout ? cards[0] : entries[0],
            start: 'top 78%',
            endTrigger: usesDesktopLayout ? cards[1] : entries[1],
            end: 'top 48%',
            scrub: 0.2,
            invalidateOnRefresh: true,
          },
        },
      )

      figures.forEach((figure, index) => {
        gsap.fromTo(
          figure,
          { autoAlpha: 0.82, y: 14, scale: 0.99 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: entries[index],
              start: 'top 82%',
              end: 'top 62%',
              scrub: 0.25,
              invalidateOnRefresh: true,
            },
          },
        )
      })

      if (isFinePointerDesktop) {
        images.forEach((image, index) => {
          gsap.to(image, {
            y: index === 0 ? -11 : -9,
            rotateZ: index === 0 ? 0.35 : -0.3,
            ease: 'none',
            scrollTrigger: {
              trigger: entries[index],
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          })
        })
      }
    })

    return () => media.revert()
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="portfolio-section experience-section"
      aria-labelledby="experience-title"
    >
      <div className="experience-section__ambient" aria-hidden="true" />
      <Container size="wide" className="experience-section__inner">
        <SectionHeading
          className="experience-section__heading"
          eyebrow="Experience"
          title="Professional Experience"
          id="experience-title"
          divider
        />

        <div ref={timelineRef} className="experience-timeline">
          <svg
            className="experience-timeline__ribbon"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <linearGradient id="experience-ribbon-body" x1="0" y1="0" x2="1" y2="0.2">
                <stop offset="0" stopColor="var(--color-platinum-dark)" stopOpacity=".84" />
                <stop offset=".16" stopColor="var(--color-platinum-highlight)" stopOpacity=".98" />
                <stop offset=".38" stopColor="var(--color-platinum-mid)" stopOpacity=".94" />
                <stop offset=".53" stopColor="var(--color-platinum-highlight)" stopOpacity="1" />
                <stop offset=".72" stopColor="var(--color-chrome-shadow)" stopOpacity=".88" />
                <stop offset=".88" stopColor="var(--color-platinum-highlight)" stopOpacity=".96" />
                <stop offset="1" stopColor="var(--color-platinum-mid)" stopOpacity=".9" />
              </linearGradient>
              <linearGradient id="experience-ribbon-highlight" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="var(--color-platinum-highlight)" stopOpacity=".18" />
                <stop offset=".44" stopColor="var(--color-platinum-highlight)" stopOpacity=".95" />
                <stop offset=".53" stopColor="var(--color-accent-champagne-highlight)" stopOpacity=".72" />
                <stop offset=".68" stopColor="var(--color-platinum-highlight)" stopOpacity="1" />
                <stop offset="1" stopColor="var(--color-platinum-highlight)" stopOpacity=".2" />
              </linearGradient>
              <linearGradient id="experience-node-edge" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="var(--color-platinum-highlight)" />
                <stop offset=".52" stopColor="var(--color-platinum-mid)" />
                <stop offset="1" stopColor="var(--color-platinum-dark)" />
              </linearGradient>
            </defs>
            <path className="experience-timeline__ribbon-shadow" data-ribbon-shadow d="M 50 0 C 60 30 40 70 50 100" />
            <path className="experience-timeline__ribbon-body" data-ribbon-body d="M 50 0 C 60 30 40 70 50 100" />
            <path className="experience-timeline__ribbon-glint" data-ribbon-glint d="M 50 0 C 60 30 40 70 50 100" />
            <path className="experience-timeline__ribbon-highlight" data-ribbon-highlight d="M 50 0 C 60 30 40 70 50 100" />
            <path className="experience-timeline__ribbon-connector-shadow" data-ribbon-connector="cargo-shadow" d="M 25 30 L 40 30" />
            <path className="experience-timeline__ribbon-connector" data-ribbon-connector="cargo-body" d="M 25 30 L 40 30" />
            <path className="experience-timeline__ribbon-connector-glint" data-ribbon-connector="cargo-glint" d="M 25 30 L 40 30" />
            <path className="experience-timeline__ribbon-connector-shadow" data-ribbon-connector="greenmince-shadow" d="M 60 70 L 75 70" />
            <path className="experience-timeline__ribbon-connector" data-ribbon-connector="greenmince-body" d="M 60 70 L 75 70" />
            <path className="experience-timeline__ribbon-connector-glint" data-ribbon-connector="greenmince-glint" d="M 60 70 L 75 70" />
            {[0, 1].map((node) => (
              <g className="experience-timeline__node" data-timeline-node key={node}>
                <circle className="experience-timeline__node-shadow" r="13" />
                <circle className="experience-timeline__node-edge" r="10" />
                <circle className="experience-timeline__node-core" r="7.2" />
                <circle className="experience-timeline__node-accent" r="1.8" />
                <circle className="experience-timeline__node-reflection" cx="-2.7" cy="-3" r="1.15" />
              </g>
            ))}
          </svg>

          {portfolioData.experience.map((experience, index) => {
            const illustration = illustrations[index]
            const placement = index === 0 ? 'cargo' : 'produce'

            return (
              <div
                className={`experience-timeline__item experience-timeline__item--${placement}`}
                data-experience-entry
                key={experience.company}
              >
                <ExperienceCard experience={experience} />
                <figure className={`experience-illustration ${illustration.className}`} aria-hidden="true">
                  <img
                    src={illustration.src}
                    alt={illustration.alt}
                    width={illustration.width}
                    height={illustration.height}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <div className="experience-card__divider" aria-hidden="true" />
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
