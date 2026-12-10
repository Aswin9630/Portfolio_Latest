import { portfolioData } from '../data/portfolio.data'
import { useThemeAsset } from '../hooks/useThemeAsset'
import { Container } from '../components/common/Container'
import { GoldenWaves } from '../components/common/GoldenWaves'
import { SocialLinks } from '../components/common/SocialLinks'

export function Hero() {
  const { personal } = portfolioData
  const portrait = useThemeAsset(personal.profileImages)
  const [givenName, ...familyName] = personal.name.split(' ')

  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-section__glow" aria-hidden="true" />
      <div className="hero-section__halo" aria-hidden="true" />
      <GoldenWaves className="hero-section__waves" />
      <Container className="hero-section__container">
        <div className="hero-section__copy">
          <span className="hero-section__rule" aria-hidden="true" />
          <h1 id="hero-title">
            <span>{givenName}</span>{' '}
            <span className="hero-section__name-accent">{familyName.join(' ')}</span>
          </h1>
          <p className="hero-section__designation">{personal.designation}</p>
          <p className="hero-section__introduction">{personal.heroIntroduction}</p>
          <SocialLinks />
        </div>

        <div className="hero-section__portrait" aria-label={`${personal.name} profile photograph`}>
          {portrait && (
            <img
              className="hero-section__portrait-image"
              src={portrait}
              alt={`${personal.name}, ${personal.designation}`}
              fetchPriority="high"
            />
          )}
          <span className="hero-section__portrait-rule" aria-hidden="true" />
        </div>
      </Container>
    </section>
  )
}
