import { ThemeProvider } from './context/ThemeContext'
import { portfolioData } from './data/portfolio.data'
import { PortfolioLayout } from './components/layout/PortfolioLayout'
import { Header } from './components/layout/Header'
import { SectionPlaceholder } from './sections/SectionPlaceholder'
import { Hero } from './sections/Hero'
import { Experience } from './sections/Experience'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { Education } from './sections/Education'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { PlatinumGlassObject } from './components/common/PlatinumGlassObject'

function PortfolioShell() {
  const sections = [
    { id: 'hero', label: 'Hero' },
    ...portfolioData.navigation.map(({ label, href }) => ({
      id: href.slice(1),
      label: label === 'Skills' ? 'Skills & Technical Tools' : label,
    })),
  ]

  return (
    <PortfolioLayout>
      <Header />
      <main>
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <PlatinumGlassObject placement="projects-education" />
        <Education />
        <PlatinumGlassObject placement="education-about" />
        <About />
        <PlatinumGlassObject placement="about-contact" />
        <Contact />
        {sections.slice(1).filter(({ id }) => !['experience', 'skills', 'projects', 'education', 'about', 'contact'].includes(id)).map((section) => (
          <SectionPlaceholder key={section.id} {...section} />
        ))}
      </main>
    </PortfolioLayout>
  )
}

export default function App() {
  return <ThemeProvider><PortfolioShell /></ThemeProvider>
}
