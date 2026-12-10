import { Download } from 'lucide-react'
import { portfolioData } from '../../data/portfolio.data'
import { Button } from './Button'

export function ResumeButton() {
  return (
    <Button
      href={portfolioData.personal.resumeUrl}
      download={portfolioData.personal.resumeFilename}
      aria-label={`Download ${portfolioData.personal.name}'s resume`}
    >
      <Download aria-hidden="true" />
      <span className="resume-button__desktop">{portfolioData.personal.resumeLabel}</span>
      <span className="resume-button__mobile">{portfolioData.personal.resumeMobileLabel}</span>
    </Button>
  )
}
