import type Lenis from 'lenis'

let portfolioScroller: Lenis | null = null

export function connectPortfolioScroller(scroller: Lenis) {
  portfolioScroller = scroller
}

export function disconnectPortfolioScroller(scroller: Lenis) {
  if (portfolioScroller === scroller) portfolioScroller = null
}

export function scrollToPortfolioTarget(target: string) {
  const element = target === '#top' ? document.getElementById('top') : document.querySelector<HTMLElement>(target)
  if (!element) return

  const atTop = target === '#top'
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const headerHeight = document.querySelector<HTMLElement>('[data-site-header]')?.getBoundingClientRect().height ?? 0
  const sectionOffset = headerHeight + (target === '#skills' ? 10 : 12)
  const offset = atTop ? 0 : -sectionOffset
  const targetTop = atTop ? 0 : element.getBoundingClientRect().top + window.scrollY

  if (portfolioScroller) {
    // Resolve the target before smooth scrolling starts. Element targets can
    // move when ScrollTrigger pins Skills mid-scroll, which can leave the
    // Lenis target short of the shared Header/Skills start offset.
    portfolioScroller.scrollTo(targetTop, {
      offset,
      immediate: reducedMotion,
      duration: reducedMotion ? 0 : 1.05,
    })
    return
  }

  window.scrollTo({ top: targetTop + offset, behavior: reducedMotion ? 'auto' : 'smooth' })
}

export function scrollToPortfolioPosition(position: number) {
  const target = Math.max(0, position)
  if (portfolioScroller) {
    portfolioScroller.scrollTo(target, { immediate: true })
    return
  }
  window.scrollTo({ top: target, behavior: 'auto' })
}
