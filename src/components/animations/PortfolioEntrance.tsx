import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/** One-shot page entrance. Theme changes update CSS only and never replay this timeline. */
export function PortfolioEntrance() {
  useGSAP(() => {
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const header = document.querySelector('[data-site-header]')
      const hero = document.querySelector('.hero-section')
      if (!header || !hero) return

      const timeline = gsap.timeline({ defaults: { ease: 'power2.out' } })
      timeline
        .from(header, {
          autoAlpha: 0,
          y: -9,
          duration: 0.42,
          clearProps: 'opacity,visibility,transform',
        })
        .from(hero.querySelector('.hero-section__rule'), {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.3,
          clearProps: 'transform',
        }, '-=0.12')
        .from(hero.querySelector('h1'), {
          autoAlpha: 0,
          y: 18,
          duration: 0.62,
          clearProps: 'opacity,visibility,transform',
        }, '-=0.05')
        .from(hero.querySelector('.hero-section__designation'), {
          autoAlpha: 0,
          y: 10,
          duration: 0.42,
          clearProps: 'opacity,visibility,transform',
        }, '-=0.28')
        .from(hero.querySelector('.hero-section__introduction'), {
          autoAlpha: 0,
          y: 9,
          duration: 0.48,
          clearProps: 'opacity,visibility,transform',
        }, '-=0.2')
        .from(hero.querySelectorAll('.social-links a'), {
          autoAlpha: 0,
          y: 9,
          duration: 0.34,
          stagger: 0.065,
          clearProps: 'opacity,visibility,transform',
        }, '-=0.16')
        .from(hero.querySelector('.hero-section__portrait-image'), {
          autoAlpha: 0,
          scale: 0.985,
          y: 9,
          duration: 0.72,
          ease: 'power1.out',
          clearProps: 'opacity,visibility,transform',
        }, '<')
    })

    return () => motion.revert()
  }, [])

  return null
}
