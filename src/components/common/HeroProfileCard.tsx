import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

gsap.registerPlugin(useGSAP)

interface HeroProfileCardProps {
  portrait: string
  name: string
  designation: string
}

export function HeroProfileCard({ portrait, name, designation }: HeroProfileCardProps) {
  const profileRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const profile = profileRef.current
    const scene = profile?.querySelector<HTMLElement>('[data-profile-tilt]')
    if (!profile || !scene) return

    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 701px)', () => {
      let bounds = profile.getBoundingClientRect()
      const updateBounds = () => { bounds = profile.getBoundingClientRect() }
      const resizeObserver = new ResizeObserver(updateBounds)
      resizeObserver.observe(profile)

      const rotateX = gsap.quickTo(scene, 'rotationX', { duration: 0.42, ease: 'power3.out' })
      const rotateY = gsap.quickTo(scene, 'rotationY', { duration: 0.42, ease: 'power3.out' })

      const onPointerEnter = () => updateBounds()
      const onPointerMove = (event: PointerEvent) => {
        const x = gsap.utils.clamp(0, 1, (event.clientX - bounds.left) / bounds.width)
        const y = gsap.utils.clamp(0, 1, (event.clientY - bounds.top) / bounds.height)
        rotateX((0.5 - y) * 8)
        rotateY((x - 0.5) * 10)
      }
      const onPointerLeave = () => {
        rotateX(0)
        rotateY(0)
      }

      profile.addEventListener('pointerenter', onPointerEnter, { passive: true })
      profile.addEventListener('pointermove', onPointerMove, { passive: true })
      profile.addEventListener('pointerleave', onPointerLeave, { passive: true })
      window.addEventListener('resize', updateBounds, { passive: true })

      return () => {
        profile.removeEventListener('pointerenter', onPointerEnter)
        profile.removeEventListener('pointermove', onPointerMove)
        profile.removeEventListener('pointerleave', onPointerLeave)
        window.removeEventListener('resize', updateBounds)
        resizeObserver.disconnect()
        rotateX.tween.kill()
        rotateY.tween.kill()
        gsap.set(scene, { clearProps: 'transform' })
      }
    })

    return () => motion.revert()
  }, { scope: profileRef })

  return (
    <div ref={profileRef} className="platinum-hero__profile" data-hero-profile data-profile-scene>
      <div className="platinum-hero__profile-scene" data-profile-tilt>
        <span className="platinum-hero__profile-shadow" aria-hidden="true" />

        <div className="platinum-hero__profile-layer-shell" data-profile-rear aria-hidden="true">
          <div className="platinum-hero__profile-layer platinum-hero__profile-layer--far" />
        </div>
        <div className="platinum-hero__profile-layer-shell" data-profile-rear aria-hidden="true">
          <div className="platinum-hero__profile-layer platinum-hero__profile-layer--rear" />
        </div>
        <div className="platinum-hero__profile-layer-shell" data-profile-rear aria-hidden="true">
          <div className="platinum-hero__profile-layer platinum-hero__profile-layer--middle" />
        </div>

      <article className="platinum-hero__profile-front" aria-label={`${name}, ${designation}`}>
        <div className="platinum-hero__profile-bezel">
          <div className="platinum-hero__profile-surface">
            <span className="platinum-hero__surface-edge" aria-hidden="true" />
            <span className="platinum-hero__surface-reflection platinum-hero__surface-reflection--left" aria-hidden="true" />
            <span className="platinum-hero__surface-reflection platinum-hero__surface-reflection--right" aria-hidden="true" />

            <img
              className="platinum-hero__portrait"
              src={portrait}
              alt={`Portrait of ${name} wearing glasses and a white shirt`}
              width={1122}
              height={1402}
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />

            <svg
              className="platinum-hero__foreground-glass"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <linearGradient id="hero-profile-glass-face" x1="0" y1="0" x2="0.15" y2="1">
                  <stop offset="0" stopColor="#ffffff" stopOpacity="0.56" />
                  <stop offset="0.24" stopColor="#fbfcff" stopOpacity="0.78" />
                  <stop offset="0.72" stopColor="#e9ecf2" stopOpacity="0.92" />
                  <stop offset="1" stopColor="#d9dde5" stopOpacity="0.96" />
                </linearGradient>
                <linearGradient id="hero-profile-glass-edge" x1="0" y1="0" x2="1" y2="0.15">
                  <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="0.44" stopColor="#e6e9ef" stopOpacity="0.7" />
                  <stop offset="0.72" stopColor="#ffffff" stopOpacity="0.96" />
                  <stop offset="1" stopColor="#c5cad4" stopOpacity="0.84" />
                </linearGradient>
              </defs>
              <path
                d="M0 3 C14 4 24 8 35 17 C49 28 60 39 74 39 C84 39 93 34 100 29 L100 100 L0 100 Z"
                fill="url(#hero-profile-glass-face)"
              />
              <path
                d="M0 3 C14 4 24 8 35 17 C49 28 60 39 74 39 C84 39 93 34 100 29"
                fill="none"
                stroke="url(#hero-profile-glass-edge)"
                strokeWidth="1.1"
              />
              <path
                d="M0 7 C17 8 26 13 37 22 C50 33 61 43 76 43 C85 43 94 39 100 35"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.42"
                strokeWidth="0.45"
              />
              <path
                d="M3 10 C18 11 28 17 39 26"
                fill="none"
                stroke="#ead5ad"
                strokeOpacity="0.28"
                strokeWidth="0.28"
              />
            </svg>

            <div className="platinum-hero__identity">
              <span className="platinum-hero__identity-name">{name}</span>
              <span className="platinum-hero__identity-role">{designation}</span>
            </div>
          </div>
        </div>
        <span className="platinum-hero__frame-glint platinum-hero__frame-glint--top" aria-hidden="true" />
        <span className="platinum-hero__frame-glint platinum-hero__frame-glint--left" aria-hidden="true" />
        <span className="platinum-hero__frame-glint platinum-hero__frame-glint--right" aria-hidden="true" />
        <span className="platinum-hero__frame-glint platinum-hero__frame-glint--bottom" aria-hidden="true" />
      </article>
      </div>
    </div>
  )
}
