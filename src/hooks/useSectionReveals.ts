import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { RefObject } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export interface SectionRevealGroup {
  selector: string
  trigger?: string
  stagger?: number
  y?: number
  scale?: number
  duration?: number
}

/** Animate in-view elements without hiding content in CSS or changing document flow. */
export function useSectionReveals(
  scopeRef: RefObject<HTMLElement | null>,
  groups: readonly SectionRevealGroup[],
) {
  useGSAP(() => {
    const scope = scopeRef.current
    if (!scope) return

    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      groups.forEach(({ selector, trigger, stagger, y = 20, scale, duration = 0.62 }) => {
        const targets = Array.from(scope.querySelectorAll<HTMLElement>(selector))
        if (targets.length === 0) return
        const triggerElement = trigger ? scope.querySelector<HTMLElement>(trigger) : undefined
        const scrollTrigger = {
          trigger: triggerElement ?? targets[0],
          start: 'top 88%',
          once: true,
        }

        if (stagger) {
          gsap.from(targets, {
            autoAlpha: 0,
            y,
            ...(scale === undefined ? {} : { scale }),
            duration,
            ease: 'power2.out',
            stagger,
            clearProps: 'opacity,visibility,transform',
            scrollTrigger,
          })
          return
        }

        targets.forEach((target) => {
          gsap.from(target, {
            autoAlpha: 0,
            y,
            ...(scale === undefined ? {} : { scale }),
            duration,
            ease: 'power2.out',
            clearProps: 'opacity,visibility,transform',
            scrollTrigger: { ...scrollTrigger, trigger: target },
          })
        })
      })
    })

    return () => motion.revert()
  }, { scope: scopeRef })
}
