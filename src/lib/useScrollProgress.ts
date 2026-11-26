import { useEffect, type RefObject } from 'react'

interface ScrollProgressOptions {
  /** Viewport fraction (0 = top, 1 = bottom) where the element's top must be for progress 0. */
  start?: number
  /** Viewport fraction where the element's `endEdge` must be for progress 1. */
  end?: number
  /** Which edge of the element reaches `end` at progress 1 (default: bottom). */
  endEdge?: 'top' | 'bottom'
  /** CSS custom property that receives the 0–1 value. */
  property?: string
}

/**
 * Writes the element's scroll progress (0 → 1) into a CSS custom property on
 * the element itself, so CSS can drive scroll-linked effects without React
 * re-rendering on every frame. Users who prefer reduced motion get 1.
 */
export function useScrollProgress<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { start = 0.9, end = 0.5, endEdge = 'bottom', property = '--p' }: ScrollProgressOptions = {},
) {
  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty(property, '1')
      return
    }

    let frame = 0
    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const distance = vh * (start - end) + (endEdge === 'bottom' ? rect.height : 0)
      const raw = (vh * start - rect.top) / Math.max(distance, 1)
      el.style.setProperty(property, Math.min(1, Math.max(0, raw)).toFixed(4))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [ref, start, end, endEdge, property])
}
