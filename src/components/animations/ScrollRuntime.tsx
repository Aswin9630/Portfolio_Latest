import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(useGSAP, ScrollTrigger)

let portfolioScroller: Lenis | null = null

export function scrollToPortfolioTarget(target: string) {
  const element = target === '#top' ? document.getElementById('top') : document.querySelector<HTMLElement>(target)
  if (!element) return

  const atTop = target === '#top'
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const headerHeight = document.querySelector<HTMLElement>('[data-site-header]')?.getBoundingClientRect().height ?? 0
  const offset = atTop ? 0 : -(headerHeight + 12)

  if (portfolioScroller) {
    portfolioScroller.scrollTo(atTop ? 0 : element, {
      offset,
      immediate: reducedMotion,
      duration: reducedMotion ? 0 : 1.05,
    })
    return
  }

  const top = atTop ? 0 : element.getBoundingClientRect().top + window.scrollY + offset
  window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' })
}

export function ScrollRuntime() {
  useGSAP(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis: Lenis | null = null
    let tick: ((time: number) => void) | null = null

    const destroyScroller = () => {
      if (!lenis) return
      if (tick) gsap.ticker.remove(tick)
      lenis.off('scroll', ScrollTrigger.update)
      if (portfolioScroller === lenis) portfolioScroller = null
      lenis.destroy()
      lenis = null
      tick = null
    }

    const createScroller = () => {
      const instance = new Lenis({ autoRaf: false, smoothWheel: !motionPreference.matches })
      lenis = instance
      portfolioScroller = instance
      const onTick = (time: number) => instance.raf(time * 1000)
      tick = onTick
      instance.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(onTick)
      ScrollTrigger.refresh()
    }

    const updateMotionPreference = () => {
      destroyScroller()
      createScroller()
    }

    createScroller()
    gsap.ticker.lagSmoothing(0)
    motionPreference.addEventListener('change', updateMotionPreference)

    return () => {
      motionPreference.removeEventListener('change', updateMotionPreference)
      destroyScroller()
    }
  }, [])

  return null
}
