import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { connectPortfolioScroller, disconnectPortfolioScroller } from '../../utils/portfolioScroll'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function ScrollRuntime() {
  useGSAP(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis: Lenis | null = null
    let tick: ((time: number) => void) | null = null

    const destroyScroller = () => {
      if (!lenis) return
      if (tick) gsap.ticker.remove(tick)
      lenis.off('scroll', ScrollTrigger.update)
      disconnectPortfolioScroller(lenis)
      lenis.destroy()
      lenis = null
      tick = null
    }

    const createScroller = () => {
      const instance = new Lenis({ autoRaf: false, smoothWheel: !motionPreference.matches })
      lenis = instance
      connectPortfolioScroller(instance)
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
