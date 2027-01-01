import { useEffect, useRef } from 'react'
import { STEPS } from './thread.js'

const SMOOTHING = 0.12

export function useThread() {
  const sectionRef = useRef(null)
  const bandRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const band = bandRef.current
    const words = [...band.querySelectorAll('[data-word]')]
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let drawn = 0
    let frame = 0

    const apply = () => {
      section.style.setProperty('--drawn', drawn.toFixed(4))
      words.forEach((word, i) =>
        word.toggleAttribute('data-on', drawn >= STEPS[i].at),
      )
      section.toggleAttribute('data-woven', drawn > 0.9)
    }

    if (still) {
      drawn = 1
      apply()
      return
    }

    const draw = () => {
      const { top, height } = band.getBoundingClientRect()
      const travelled = innerHeight * 0.9 - top
      const target = Math.min(
        1,
        Math.max(0, travelled / (innerHeight * 0.4 + height)),
      )
      drawn += (target - drawn) * SMOOTHING
      if (Math.abs(target - drawn) < 0.001) drawn = target
      apply()
      frame = drawn === target ? 0 : requestAnimationFrame(draw)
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

    observer.observe(section)
    return () => {
      observer.disconnect()
      removeEventListener('scroll', request)
      removeEventListener('resize', request)
      cancelAnimationFrame(frame)
    }
  }, [])

  return { sectionRef, bandRef }
}
