import { createElement, useState } from 'react'
import { Network } from 'lucide-react'
import { getProjectIcon } from '../../utils/iconRegistry'

interface ProjectPreviewImageProps {
  src: string
  alt: string
  fallbackIcon: string
  imageType: 'illustration' | 'screenshot'
  width: number
  height: number
}

/** Renders a decorative project sculpture or replaceable application screenshot. */
export function ProjectPreviewImage({ src, alt, fallbackIcon, imageType, width, height }: ProjectPreviewImageProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null)
  const Icon = getProjectIcon(fallbackIcon) ?? Network
  const failed = failedSource === src

  return (
    <div
      className={`project-preview project-preview--${imageType}`}
      role={imageType === 'screenshot' ? 'img' : undefined}
      aria-label={imageType === 'screenshot' ? alt : undefined}
      aria-hidden={imageType === 'illustration' ? true : undefined}
    >
      {failed ? (
        <div className="project-preview__fallback" aria-hidden="true">
          {createElement(Icon)}
        </div>
      ) : (
        <img
          src={src}
          alt=""
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          onError={() => setFailedSource(src)}
        />
      )}
    </div>
  )
}
