interface GoldenWavesProps {
  className?: string
}

export function GoldenWaves({ className }: GoldenWavesProps) {
  return (
    <svg className={className ?? 'golden-waves'} viewBox="0 0 1200 180" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path fill="none" d="M0 115 C190 18 290 172 480 88 S790 20 940 96 1080 150 1200 52" />
      <path fill="none" d="M0 145 C170 55 290 198 485 112 S780 50 930 120 1090 170 1200 82" />
    </svg>
  )
}
