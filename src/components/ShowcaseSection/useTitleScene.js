import { useEffect, useRef } from 'react'

const LETTER = { start: 0.4, gap: 0.065, length: 0.4, rise: 0.8 }
const PILL = { start: 0.95, gap: 0.08, length: 0.7, from: 0.68, to: -0.72 }
const BLUR = 14
const SMOOTHING = 0.14

const clamp = (value) => Math.min(1, Math.max(0, value))
const easeOut = (value) => 1 - (1 - value) ** 3

export function useTitleScene() {
  const trackRef = useRef(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const track = trackRef.current
    const letters = [...track.querySelectorAll('[data-letter]')]
    const pills = [...track.querySelectorAll('[data-pill]')]
    let position = null
    let frame = 0

    const draw = () => {
      const view = innerHeight
      const target = (view - track.getBoundingClientRect().top) / view
      position =
        position === null ? target : position + (target - position) * SMOOTHING
      if (Math.abs(target - position) < 0.0005) position = target

      letters.forEach((letter, i) => {
        const progress = clamp(
          (position - LETTER.start - i * LETTER.gap) / LETTER.length,
        )
        const offset = (1 - easeOut(progress)) * LETTER.rise * view
        letter.style.transform = `translate3d(0, ${offset}px, 0)`
        letter.style.opacity = progress
        letter.style.filter =
          progress < 1 ? `blur(${((1 - progress) * BLUR).toFixed(2)}px)` : 'none'
      })

      pills.forEach((pill, i) => {
        const progress = clamp(
          (position - PILL.start - i * PILL.gap) / PILL.length,
        )
        const offset = (PILL.from + (PILL.to - PILL.from) * progress) * view
        const tilt = Number(pill.dataset.pill) * (0.5 + progress)
        pill.style.transform = `translate3d(0, ${offset}px, 0) rotate(${tilt}deg)`
      })

      frame = position === target ? 0 : requestAnimationFrame(draw)
    }

    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    const observer = new IntersectionObserver(([entry]) => {
      const listen = entry.isIntersecting
        ? addEventListener
        : removeEventListener
      listen('scroll', request, { passive: true })
      listen('resize', request)
      request()
    })

    observer.observe(track)
    return () => {
      observer.disconnect()
      removeEventListener('scroll', request)
      removeEventListener('resize', request)
      cancelAnimationFrame(frame)
    }
  }, [])

  return trackRef
}
