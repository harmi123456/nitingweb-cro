import { useEffect, useRef } from 'react'

const START = 0.92
const END = 0.3

export function useScrollTint() {
  const ref = useRef(null)

  useEffect(() => {
    const section = ref.current
    let frame = 0

    const paint = () => {
      frame = 0
      const top = section.getBoundingClientRect().top / innerHeight
      const progress = Math.min(1, Math.max(0, (START - top) / (START - END)))
      const eased = progress * progress * (3 - 2 * progress)
      section.style.setProperty('--tint', `${(eased * 100).toFixed(1)}%`)
    }

    const request = () => {
      frame ||= requestAnimationFrame(paint)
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

  return ref
}
