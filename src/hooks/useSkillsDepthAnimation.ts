import type { RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface SkillsDepthAnimationOptions {
  sectionRef: RefObject<HTMLElement | null>
  categoryCount: number
}

/** Pinned chapter journey; one scroll-scrubbed timeline controls every category in either direction. */
export function useSkillsDepthAnimation({ sectionRef, categoryCount }: SkillsDepthAnimationOptions) {
  useGSAP(() => {
    const section = sectionRef.current
    if (!section || categoryCount < 2) return

    const motion = gsap.matchMedia()
    let disposed = false
    const timelineDuration = categoryCount

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const layers = Array.from(section.querySelectorAll<HTMLElement>('[data-skill-layer]'))
      const rings = section.querySelector<HTMLElement>('[data-skill-rings]')
      if (layers.length !== categoryCount || !rings) return

      const headerHeight = document.querySelector<HTMLElement>('[data-site-header]')?.getBoundingClientRect().height ?? 0
      section.style.setProperty('--skills-header-offset', `${Math.round(headerHeight)}px`)
      section.classList.add('skills-depth--pinned')
      // Establish a visible baseline before ScrollTrigger can render the
      // timeline at a restored/current scroll position. Language is always
      // the first readable layer at the section's start boundary.
      gsap.set(layers, { z: -450, y: 16, opacity: 0 })
      gsap.set(layers[0], { z: 0, y: 0, opacity: 1 })
      // Build the entire timeline before attaching ScrollTrigger. Creating a
      // trigger on an empty timeline can measure a zero-length range when the
      // page restores a non-zero scroll position, which skips Chapter 01.
      const timeline = gsap.timeline({ defaults: { ease: 'none' }, paused: true })

      // Give the opening Language chapter a full reading segment. This makes
      // the start state deliberate instead of allowing a quick transition as
      // soon as the pin begins. The same timeline still reverses seamlessly.
      timeline.to({}, { duration: 1 }, 0)
      let position = 1
      for (let index = 0; index < categoryCount - 1; index += 1) {
        if (index > 0) {
          timeline.to({}, { duration: 0.65 }, position)
          position += 0.65
        }
        timeline.fromTo(layers[index], {
          z: 0,
          y: 0,
          opacity: 1,
        }, {
          z: 350,
          y: -10,
          opacity: 0,
          duration: 0.35,
          ease: 'power2.inOut',
          immediateRender: false,
        }, position)
        timeline.fromTo(layers[index + 1], {
          z: -450,
          y: 16,
          opacity: 0,
        }, {
          z: 0,
          y: 0,
          opacity: 1,
          duration: 0.35,
          ease: 'power2.out',
          immediateRender: false,
        }, position)
        position += 0.35
      }
      timeline.to({}, { duration: 1 }, position)
      timeline.to(rings, {
        scale: 1.035,
        rotation: 2,
        transformOrigin: '50% 50%',
        duration: timelineDuration,
        ease: 'none',
      }, 0)

      const scrollTrigger = ScrollTrigger.create({
        id: 'skills-depth-pin',
        trigger: section,
        animation: timeline,
        start: () => {
          const currentHeaderHeight = document.querySelector<HTMLElement>('[data-site-header]')?.getBoundingClientRect().height ?? 0
          // Header navigation targets this same offset, so direct navigation
          // arrives at progress zero with Languages as the active chapter.
          return `top top+=${Math.round(currentHeaderHeight + 12)}`
        },
        end: () => {
          const currentHeaderHeight = document.querySelector<HTMLElement>('[data-site-header]')?.getBoundingClientRect().height ?? 0
          const visibleHeight = window.innerHeight - currentHeaderHeight
          const width = window.innerWidth
          const isMobile = width <= 760
          const isTablet = width <= 1024
          const distancePerCategory = isMobile
            ? gsap.utils.clamp(280, 380, visibleHeight * 0.62)
            : isTablet
              ? gsap.utils.clamp(420, 520, visibleHeight * 0.68)
              : gsap.utils.clamp(500, 580, visibleHeight * 0.72)
          return `+=${Math.round(distancePerCategory * timelineDuration)}`
        },
        pin: section,
        pinSpacing: true,
        // Lenis already smooths wheel/touch input; keep category state exactly
        // synchronized with the native scroll position in both directions.
        scrub: true,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        refreshPriority: 1,
        onToggle: (self) => {
          window.dispatchEvent(new CustomEvent('portfolio:skills-pin-state', {
            detail: { active: self.isActive, direction: self.direction },
          }))
        },
      })
      if (scrollTrigger.isActive) {
        window.dispatchEvent(new CustomEvent('portfolio:skills-pin-state', {
          detail: { active: true, direction: scrollTrigger.direction },
        }))
      }

      // Refresh after the pin class and timeline have both reached the DOM.
      // Refreshing synchronously here can cache a stale start when another
      // pinned/revealed section is also initializing in the same React commit.
      const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh())
      return () => {
        cancelAnimationFrame(refreshFrame)
        scrollTrigger.kill()
        timeline.kill()
        section.classList.remove('skills-depth--pinned')
        section.style.removeProperty('--skills-header-offset')
      }
    })

    document.fonts?.ready.then(() => {
      if (!disposed) requestAnimationFrame(() => ScrollTrigger.refresh())
    })

    return () => {
      disposed = true
      motion.revert()
    }
  }, { scope: sectionRef })

}
