import '../../styles/platinum-glass-object.css'

type PlatinumGlassObjectProps = {
  placement: 'projects-education' | 'education-about' | 'about-contact'
}

/** Places the supplied glass sculpture in the zero-height whitespace between sections. */
export function PlatinumGlassObject({ placement }: PlatinumGlassObjectProps) {
  const id = `platinum-code-glass-${placement}`

  return (
    <div className={`platinum-glass-object platinum-glass-object--${placement}`} aria-hidden="true">
      <svg viewBox="0 0 220 184" fill="none" focusable="false">
        <defs>
          <linearGradient id={`${id}-chrome`} x1="24" y1="28" x2="188" y2="153" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff" />
            <stop offset=".16" stopColor="#9299a7" />
            <stop offset=".31" stopColor="#fff" />
            <stop offset=".53" stopColor="#c2c7d0" />
            <stop offset=".7" stopColor="#fff" />
            <stop offset=".86" stopColor="#9da4b1" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <linearGradient id={`${id}-glass`} x1="52" y1="37" x2="162" y2="140" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff" stopOpacity=".82" />
            <stop offset=".48" stopColor="#e9edf4" stopOpacity=".48" />
            <stop offset="1" stopColor="#cbd1dc" stopOpacity=".72" />
          </linearGradient>
          <linearGradient id={`${id}-symbol`} x1="77" y1="70" x2="144" y2="105" gradientUnits="userSpaceOnUse">
            <stop stopColor="#858d9a" />
            <stop offset=".28" stopColor="#fff" />
            <stop offset=".52" stopColor="#aeb4bf" />
            <stop offset=".76" stopColor="#fff" />
            <stop offset="1" stopColor="#9299a7" />
          </linearGradient>
          <radialGradient id={`${id}-gloss`} cx="0" cy="0" r="1" gradientTransform="matrix(91 0 0 45 80 34)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff" stopOpacity=".94" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <filter id={`${id}-shadow`} x="4" y="4" width="212" height="174" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
            <feGaussianBlur in="SourceAlpha" stdDeviation="6" />
            <feOffset dy="7" />
            <feComponentTransfer><feFuncA slope=".18" type="linear" /></feComponentTransfer>
            <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <g filter={`url(#${id}-shadow)`}>
          <rect x="26" y="22" width="150" height="128" rx="24" fill={`url(#${id}-glass)`} fillOpacity=".52" stroke={`url(#${id}-chrome)`} strokeWidth="3" transform="rotate(-9 26 22)" />
          <rect x="50" y="18" width="140" height="132" rx="25" fill={`url(#${id}-glass)`} fillOpacity=".38" stroke="white" strokeOpacity=".88" strokeWidth="2" transform="rotate(7 50 18)" />
          <path d="M25 105C61 84 75 78 110 88c32 9 51 22 88-4" stroke={`url(#${id}-chrome)`} strokeOpacity=".92" strokeWidth="3" />
          <path d="M19 110c39-20 57-24 91-14 30 9 50 22 87-3" stroke="white" strokeOpacity=".92" strokeWidth="1.2" />

          <g transform="rotate(-4 110 91)">
            <rect x="54" y="37" width="112" height="104" rx="22" fill="#9da5b2" fillOpacity=".24" />
            <rect x="52" y="33" width="112" height="104" rx="22" fill={`url(#${id}-chrome)`} stroke="#fff" strokeWidth="1.5" />
            <rect x="57" y="38" width="102" height="94" rx="18" fill={`url(#${id}-glass)`} stroke="#fff" strokeOpacity=".94" />
            <path d="M72 40c15-5 48-8 73 0" stroke={`url(#${id}-gloss)`} strokeWidth="12" strokeLinecap="round" />

            <g stroke="#77808e" strokeOpacity=".38" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 2)">
              <path d="m91 69-15 13 15 13m38-26 15 13-15 13m-7-29-14 31" />
            </g>
            <g stroke={`url(#${id}-symbol)`} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m91 67-15 13 15 13m38-26 15 13-15 13m-7-29-14 31" />
            </g>
            <path d="m77 79 14-12m37 0 15 13" stroke="white" strokeOpacity=".8" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          <path d="M60 27c18-8 67-11 91-4" stroke="white" strokeOpacity=".9" strokeWidth="2" strokeLinecap="round" />
          <path d="M175 59c7 13 8 32 4 46" stroke="white" strokeOpacity=".8" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M56 151c27 10 75 11 105 1" stroke={`url(#${id}-chrome)`} strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  )
}
