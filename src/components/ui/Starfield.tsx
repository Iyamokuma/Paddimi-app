import { useEffect, useRef } from 'react'
import { cn } from '../../lib/utils'

interface Star {
  x: number
  y: number
  r: number
  alpha: number
  speed: number
  phase: number
}

interface Streak {
  x: number
  y: number
  length: number
  speed: number
  alpha: number
}

interface StarfieldProps {
  className?: string
  /** Stars per square pixel. */
  density?: number
  /** Number of slow vertical light streaks. */
  streaks?: number
  /** Fraction of the height (0–1) below which stars fade out. */
  fadeFrom?: number
}

/**
 * Twinkling star field + falling light streaks on a canvas. Pauses when off
 * screen or in a background tab, and renders a still frame for reduced motion.
 */
export function Starfield({ className, density = 0.00011, streaks = 8, fadeFrom = 0.55 }: StarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let stars: Star[] = []
    let lines: Streak[] = []
    let frame = 0
    let last = 0
    let onScreen = true

    const makeStreak = (anywhere: boolean): Streak => ({
      x: Math.round(Math.random() * width) + 0.5,
      y: anywhere ? Math.random() * height * 0.7 : -Math.random() * 200,
      length: 50 + Math.random() * 130,
      speed: 12 + Math.random() * 30,
      alpha: 0.12 + Math.random() * 0.3,
    })

    const seed = () => {
      const count = Math.round(width * height * density)
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.9,
        r: Math.random() < 0.85 ? 0.4 + Math.random() * 0.6 : 1 + Math.random() * 0.6,
        alpha: 0.25 + Math.random() * 0.65,
        speed: 0.4 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
      }))
      lines = Array.from({ length: streaks }, () => makeStreak(true))
    }

    const draw = (time: number) => {
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 0
      last = time
      ctx.clearRect(0, 0, width, height)

      ctx.fillStyle = '#ffffff'
      for (const star of stars) {
        const fade = 1 - Math.max(0, (star.y / height - fadeFrom) / 0.3)
        if (fade <= 0) continue
        const twinkle = reduceMotion ? 0.8 : 0.5 + 0.5 * Math.sin((time / 1000) * star.speed + star.phase)
        ctx.globalAlpha = star.alpha * twinkle * fade
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalAlpha = 1
      ctx.lineWidth = 1
      for (const line of lines) {
        // Fade out toward the bottom, and in from the top so streaks never cross the nav.
        const fade = (1 - Math.max(0, (line.y / height - fadeFrom) / 0.25))
          * Math.min(1, Math.max(0, (line.y - line.length - 90) / 140))
        if (fade > 0) {
          const gradient = ctx.createLinearGradient(line.x, line.y - line.length, line.x, line.y)
          gradient.addColorStop(0, 'rgba(143, 176, 255, 0)')
          gradient.addColorStop(1, `rgba(200, 216, 255, ${line.alpha * fade})`)
          ctx.strokeStyle = gradient
          ctx.beginPath()
          ctx.moveTo(line.x, line.y - line.length)
          ctx.lineTo(line.x, line.y)
          ctx.stroke()
        }
        line.y += line.speed * dt
        if (line.y - line.length > height * (fadeFrom + 0.25)) Object.assign(line, makeStreak(false))
      }
    }

    const loop = (time: number) => {
      draw(time)
      frame = requestAnimationFrame(loop)
    }
    const start = () => {
      if (reduceMotion || frame || !onScreen || document.hidden) return
      last = 0
      frame = requestAnimationFrame(loop)
    }
    const stop = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
      draw(performance.now())
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      if (onScreen) start()
      else stop()
    })
    visibility.observe(canvas)
    const onVisibilityChange = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVisibilityChange)

    resize()
    start()

    return () => {
      stop()
      resizeObserver.disconnect()
      visibility.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [density, streaks, fadeFrom])

  return <canvas ref={canvasRef} aria-hidden className={cn('pointer-events-none absolute inset-0 h-full w-full', className)} />
}
