import { useId, useRef } from 'react'
import { Code2, ExternalLink, Mail, Send } from 'lucide-react'
import { FaLinkedinIn } from 'react-icons/fa'
import { Toaster } from 'sonner'
import { ContactForm } from '../components/common/ContactForm'
import { Container } from '../components/common/Container'
import { portfolioData } from '../data/portfolio.data'
import { useSectionReveals } from '../hooks/useSectionReveals'
import '../styles/contact.css'

const contactReveals = [
  { selector: '.contact-section__heading' },
  { selector: '.contact-section__sculpture', y: 10, scale: 0.985 },
  { selector: '.contact-section__details .contact-detail', stagger: 0.1, y: 12 },
  { selector: '.contact-section__form-card', y: 18 },
] as const

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  useSectionReveals(sectionRef, contactReveals)
  const { contact } = portfolioData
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
            <h3>{contact.reachOutLabel}</h3>
            <div className="contact-section__sculpture" aria-hidden="true">
              <svg viewBox="0 0 440 230" role="presentation" focusable="false">
                <defs>
                  <linearGradient id="contact-metal-base" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset="0.2" stopColor="#aeb4bf" />
                    <stop offset="0.38" stopColor="#ffffff" />
                    <stop offset="0.6" stopColor="#c2c7d0" />
                    <stop offset="0.78" stopColor="#ffffff" />
                    <stop offset="1" stopColor="#9299a7" />
                  </linearGradient>
                  <linearGradient id="contact-pearl-face" x1="0" y1="0" x2="0.9" y2="1">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset="0.52" stopColor="#f5f6f9" />
                    <stop offset="1" stopColor="#d9dde5" />
                  </linearGradient>
                  <linearGradient id="contact-chrome-fold" x1="0" y1="0" x2="1" y2="0.8">
                    <stop offset="0" stopColor="#a2a9b5" />
                    <stop offset="0.42" stopColor="#ffffff" />
                    <stop offset="0.72" stopColor="#c3c8d1" />
                    <stop offset="1" stopColor="#fdfdff" />
                  </linearGradient>
                  <filter id="contact-object-shadow" x="-20%" y="-25%" width="140%" height="170%">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="7" />
                    <feOffset dy="8" />
                    <feComponentTransfer><feFuncA type="linear" slope="0.2" /></feComponentTransfer>
                    <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
                  </filter>
                </defs>
                <ellipse cx="222" cy="195" rx="128" ry="17" fill="url(#contact-metal-base)" opacity="0.76" />
                <ellipse cx="222" cy="189" rx="104" ry="10" fill="#ffffff" opacity="0.7" />
                <g filter="url(#contact-object-shadow)">
                  <path d="M122 78 220 28l98 50-12 101H134Z" fill="url(#contact-metal-base)" stroke="#ffffff" strokeWidth="3" />
                  <path d="M130 82 220 38l90 44-8 86H138Z" fill="url(#contact-pearl-face)" stroke="#aeb4bf" strokeWidth="2" />
                  <path d="m132 83 88 67 88-67" fill="none" stroke="url(#contact-chrome-fold)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="m138 166 60-50m104 50-60-50" fill="none" stroke="#ffffff" strokeOpacity="0.88" strokeWidth="3" />
                  <path d="m132 83 88 67 88-67" fill="none" stroke="#9299a7" strokeOpacity="0.65" strokeWidth="1.5" />
                  <circle cx="220" cy="148" r="9" fill="#b77c2a" stroke="#ead5ad" strokeWidth="3" />
                  <circle cx="220" cy="148" r="3" fill="#fff8e8" />
                </g>
                <path d="M79 106c14-39 47-69 88-82M363 95c-9-27-28-49-53-64" fill="none" stroke="url(#contact-metal-base)" strokeWidth="2" strokeLinecap="round" />
                <circle cx="82" cy="100" r="4" fill="#fff" stroke="#aeb4bf" strokeWidth="2" />
                <circle cx="358" cy="92" r="4" fill="#fff" stroke="#aeb4bf" strokeWidth="2" />
              </svg>
            </div>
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
      </Container>
      <span className="contact-section__plane" aria-hidden="true"><Code2 /></span>
      <Toaster theme="light" position="top-right" />
    </section>
  )
}
