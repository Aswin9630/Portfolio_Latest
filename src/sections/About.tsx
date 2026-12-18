import { useRef } from 'react'
import { Code2, Lightbulb, TrendingUp } from 'lucide-react'
import { AboutPanel } from '../components/common/AboutPanel'
import { portfolioData } from '../data/portfolio.data'
import { useSectionReveals } from '../hooks/useSectionReveals'
import '../styles/about.css'

const aboutReveals = [
  { selector: '.about-section__heading' },
  { selector: '.about-panel', stagger: 0.12, y: 18 },
  { selector: '.about-panel__visual img', stagger: 0.08, y: 8, scale: 0.975 },
  { selector: '.about-quote', y: 16 },
] as const

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  useSectionReveals(sectionRef, aboutReveals)
  const { about } = portfolioData
  const titlePrefix = about.heading.replace(about.headingHighlight, '').trimEnd()

  return (
    <section ref={sectionRef} id="about" className="portfolio-section about-section" aria-labelledby="about-title">
      <div className="about-section__ambient" aria-hidden="true" />
      <svg className="about-section__line-art" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 205 C135 210 105 88 330 28 S520 -18 655 -16" />
        <path d="M0 245 C145 250 120 128 345 68 S535 22 670 24" />
        <path d="M1440 185 C1300 185 1315 80 1100 30 S915 -10 790 -6" />
        <path d="M1440 225 C1295 225 1305 120 1090 70 S900 30 775 34" />
        <path d="M0 825 C220 765 350 880 560 825 S920 775 1120 830 1320 855 1440 790" />
        <path d="M0 855 C220 795 350 910 560 855 S920 805 1120 860 1320 885 1440 820" />
      </svg>
      <div className="about-section__inner">
        <header className="about-section__heading">
          <p className="about-section__eyebrow"><span />{about.eyebrow}<span /></p>
          <h2 id="about-title">{titlePrefix} <span>{about.headingHighlight}</span></h2>
        </header>

        <div className="about-section__grid">
          <AboutPanel
            className="about-panel--story"
            heading={about.bioHeading}
            icon={<Code2 />}
            illustration={about.illustrations.study}
            illustrationWidth={about.illustrations.studyWidth}
            illustrationHeight={about.illustrations.studyHeight}
            illustrationClassName="about-panel__visual--study"
          >
            <div className="about-copy">
              {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </AboutPanel>

          <AboutPanel
            className="about-panel--career"
            heading={about.careerTransition.heading}
            icon={<TrendingUp />}
            illustration={about.illustrations.careerTransition}
            illustrationWidth={about.illustrations.careerTransitionWidth}
            illustrationHeight={about.illustrations.careerTransitionHeight}
            illustrationClassName="about-panel__visual--career"
          >
            <div className="about-copy">
              {about.careerTransition.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </AboutPanel>

          <AboutPanel
            className="about-panel--drives"
            heading={about.whatDrivesMe.heading}
            icon={<Lightbulb />}
            illustration={about.illustrations.purpose}
            illustrationWidth={about.illustrations.purposeWidth}
            illustrationHeight={about.illustrations.purposeHeight}
            illustrationClassName="about-panel__visual--purpose"
          >
            <div className="about-copy">
              {about.whatDrivesMe.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </AboutPanel>
        </div>

        <figure className="about-quote">
          <span className="about-quote__mark" aria-hidden="true">&ldquo;</span>
          <blockquote>{about.closingQuote}</blockquote>
          <span className="about-quote__mark" aria-hidden="true">&rdquo;</span>
        </figure>
      </div>
    </section>
  )
}
