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
      const hero = document.querySelector('.platinum-hero')
      if (!header || !hero) return

      const timeline = gsap.timeline({ defaults: { ease: 'power2.out' } })
      timeline
        .from(header, {
          autoAlpha: 0.82,
          y: -9,
          duration: 0.4,
          clearProps: 'opacity,visibility,transform',
        }, 0)
        .from(header.querySelector('.ak-logo'), {
          autoAlpha: 0.68,
          y: 4,
          duration: 0.3,
          clearProps: 'opacity,visibility,transform',
        }, 0.14)

      if (window.matchMedia('(min-width: 701px)').matches) {
        timeline.from(header.querySelectorAll('.site-nav__link'), {
          autoAlpha: 0.72,
          y: 5,
          duration: 0.26,
          stagger: 0.035,
          clearProps: 'opacity,visibility,transform',
        }, 0.16)
      }

      timeline
        .from(hero.querySelector('.platinum-hero__role'), {
          autoAlpha: 0,
          y: 8,
          duration: 0.3,
          clearProps: 'opacity,visibility,transform',
        }, 0.32)
        .from(hero.querySelector('h1'), {
          autoAlpha: 0,
          y: 14,
          duration: 0.52,
          clearProps: 'opacity,visibility,transform',
        }, 0.49)
        .fromTo(hero.querySelector('h1'), {
          '--hero-shine-position': '120%',
        }, {
          '--hero-shine-position': '-120%',
          duration: 0.82,
          ease: 'power2.inOut',
        }, 0.68)
        .from(hero.querySelector('.platinum-hero__introduction'), {
          autoAlpha: 0,
          y: 8,
          duration: 0.38,
          clearProps: 'opacity,visibility,transform',
        }, 0.82)
        .from(hero.querySelectorAll('.platinum-hero__actions .button'), {
          autoAlpha: 0,
          y: 7,
          duration: 0.3,
          stagger: 0.07,
          clearProps: 'opacity,visibility,transform',
        }, 1.08)
        .from(hero.querySelectorAll('.social-links a'), {
          autoAlpha: 0,
          y: 7,
          duration: 0.28,
          stagger: 0.05,
          clearProps: 'opacity,visibility,transform',
        }, 1.22)
        .from(hero.querySelector('.platinum-hero__profile'), {
          autoAlpha: 0,
          scale: 0.985,
          y: 12,
          duration: 0.58,
          ease: 'power1.out',
          clearProps: 'opacity,visibility,transform',
        }, 0.8)
        .fromTo(hero.querySelectorAll('[data-profile-rear]'), {
          autoAlpha: 0,
          x: (index: number) => index === 1 ? 11 : -9,
          y: 8,
          scale: 0.985,
        }, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.48,
          stagger: 0.075,
          ease: 'power2.out',
          clearProps: 'opacity,visibility,transform',
        }, 1.02)
        .fromTo(hero.querySelectorAll('.platinum-hero__frame-glint--top, .platinum-hero__frame-glint--bottom'), {
          autoAlpha: 0,
          scaleX: 0.2,
          transformOrigin: 'center',
        }, {
          autoAlpha: 0.82,
          scaleX: 1,
          duration: 0.34,
          stagger: 0.07,
          ease: 'sine.out',
          clearProps: 'opacity,visibility,transform,transformOrigin',
        }, 1.26)
        .fromTo(hero.querySelectorAll('.platinum-hero__frame-glint--left, .platinum-hero__frame-glint--right'), {
          autoAlpha: 0,
          scaleY: 0.2,
          transformOrigin: 'center',
        }, {
          autoAlpha: 0.82,
          scaleY: 1,
          duration: 0.34,
          stagger: 0.07,
          ease: 'sine.out',
          clearProps: 'opacity,visibility,transform,transformOrigin',
        }, 1.31)
        .from(hero.querySelector('.platinum-hero__ribbons'), {
          autoAlpha: 0,
          duration: 0.46,
          clearProps: 'opacity,visibility',
        }, 1.42)
    })

    return () => motion.revert()
  }, [])

  return null
}
