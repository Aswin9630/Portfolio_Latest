import { useId, useRef } from 'react'
import { ArrowUpRight, Code2, ExternalLink, Mail, Send } from 'lucide-react'
import { FaLinkedinIn } from 'react-icons/fa'
import { Toaster } from 'sonner'
import { ContactForm } from '../components/common/ContactForm'
import { Container } from '../components/common/Container'
import { useTheme } from '../context/ThemeContext'
import { portfolioData } from '../data/portfolio.data'
import { useSectionReveals } from '../hooks/useSectionReveals'

const contactReveals = [
  { selector: '.contact-section__heading' },
  { selector: '.contact-section__form-card', y: 18 },
] as const

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  useSectionReveals(sectionRef, contactReveals)
  const { contact } = portfolioData
  const { theme } = useTheme()
  const titleId = useId()
  const headingBreak = contact.heading.lastIndexOf(' ')

  return (
    <section ref={sectionRef} id="contact" className="portfolio-section contact-section" aria-labelledby={titleId}>
      <div className="contact-section__ambient" aria-hidden="true" />
      <svg className="contact-section__waves" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 84 C170 42 180 8 340 30 S600 120 760 78 1050 12 1210 49 1360 92 1440 47" />
        <path d="M0 102 C170 60 180 26 340 48 S600 138 760 96 1050 30 1210 67 1360 110 1440 65" />
      </svg>
      <Container className="contact-section__inner">
        <header className="contact-section__heading">
          <p className="contact-section__eyebrow"><span />Contact<span /></p>
          <h2 id={titleId}>
            {contact.heading.slice(0, headingBreak)}{' '}
            <span>{contact.heading.slice(headingBreak + 1)}</span>
          </h2>
          <p className="contact-section__subtitle">{contact.subtitle}</p>
        </header>

        <div className="contact-section__grid">
          <aside className="contact-section__details" aria-label="Contact information">
            <div className="contact-section__intro-icon" aria-hidden="true"><Send /></div>
            <h3>Get in Touch</h3>
            <p className="contact-section__intro">{contact.subtitle}</p>
            <div className="contact-section__detail-list">
              <a className="contact-detail" href={`mailto:${contact.email}`}>
                <span className="contact-detail__icon" aria-hidden="true"><Mail /></span>
                <span className="contact-detail__copy">
                  <strong>Email</strong>
                  <span>{contact.email}</span>
                </span>
              </a> 
              <a className="contact-detail" href={contact.linkedIn.url} target="_blank" rel="noopener noreferrer" aria-label="Open LinkedIn profile in a new tab">
                <span className="contact-detail__icon contact-detail__icon--linkedin" aria-hidden="true"><FaLinkedinIn /></span>
                <span className="contact-detail__copy">
                  <strong>LinkedIn</strong>
                  <span>{contact.linkedIn.url.replace(/^https?:\/\//, '')}</span>
                </span>
                <ExternalLink className="contact-detail__external" aria-hidden="true" />
              </a>
            </div>
            <div className="contact-section__landscape" aria-hidden="true">
              <svg viewBox="0 0 620 180" preserveAspectRatio="none">
                <path d="M0 156 92 77l42 46 91-101 73 96 56-50 75 79 71-98 120 107v44H0Z" />
                <path d="m0 173 117-53 79 42 103-71 85 69 77-41 84 43 75-55v73H0Z" />
              </svg>
            </div>
          </aside>

          <div className="contact-section__form-card">
            <ContactForm />
          </div>
        </div>
        <div className="contact-section__mobile-contact-label" aria-hidden="true"><span />{contact.reachOutLabel}<span /></div>
        <div className="contact-section__mobile-details">
          <a className="contact-detail" href={`mailto:${contact.email}`}>
            <span className="contact-detail__icon" aria-hidden="true"><Mail /></span>
            <span className="contact-detail__copy"><strong>Email</strong><span>{contact.email}</span></span>
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a className="contact-detail" href={contact.linkedIn.url} target="_blank" rel="noopener noreferrer" aria-label="Open LinkedIn profile in a new tab">
            <span className="contact-detail__icon contact-detail__icon--linkedin" aria-hidden="true"><FaLinkedinIn /></span>
            <span className="contact-detail__copy"><strong>LinkedIn</strong><span>{contact.linkedIn.url.replace(/^https?:\/\//, '')}</span></span>
            <ExternalLink aria-hidden="true" />
          </a>
        </div>
      </Container>
      <span className="contact-section__plane" aria-hidden="true"><Code2 /></span>
      <Toaster theme={theme} position="top-right" />
    </section>
  )
}
