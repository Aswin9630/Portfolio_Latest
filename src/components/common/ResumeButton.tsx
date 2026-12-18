import { Download } from 'lucide-react'
import { portfolioData } from '../../data/portfolio.data'
import { Button } from './Button'

interface ResumeButtonProps {
  compact?: boolean
}

export function ResumeButton({ compact = false }: ResumeButtonProps) {
  return (
    <Button
      href={portfolioData.personal.resumeUrl}
      download={portfolioData.personal.resumeFilename}
      variant="primary"
      aria-label={`Download ${portfolioData.personal.name}'s resume`}
    >
      <Download aria-hidden="true" />
      <span className="resume-button__desktop">{portfolioData.personal.resumeLabel}</span>
      <span className="resume-button__mobile">{compact ? 'Resume' : portfolioData.personal.resumeMobileLabel}</span>
    </Button>
  )
}
