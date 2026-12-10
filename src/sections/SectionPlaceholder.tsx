interface SectionPlaceholderProps {
  id: string
  label: string
}

export function SectionPlaceholder({ id, label }: SectionPlaceholderProps) {
  return <section id={id} className="portfolio-section" aria-label={`${label} section`} tabIndex={-1} />
}
