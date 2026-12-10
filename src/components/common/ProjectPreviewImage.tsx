import { useState } from 'react'
import { Network } from 'lucide-react'
import { getProjectIcon } from '../../utils/iconRegistry'

interface ProjectPreviewImageProps {
  src: string
  alt: string
  fallbackIcon: string
}

/** Keeps project preview dimensions stable and shows a themed icon if its remote image fails. */
export function ProjectPreviewImage({ src, alt, fallbackIcon }: ProjectPreviewImageProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null)
  const Icon = getProjectIcon(fallbackIcon) ?? Network
  const failed = failedSource === src

  return (
    <div className="project-preview" role="img" aria-label={alt}>
      {failed ? (
        <div className="project-preview__fallback" aria-hidden="true">
          <Icon />
        </div>
      ) : (
        <img src={src} alt="" loading="lazy" onError={() => setFailedSource(src)} />
      )}
    </div>
  )
}
