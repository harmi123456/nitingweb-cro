import { useEffect, useRef } from 'react'

const START = 0.96
const END = 0.6
const SMOOTHING = 0.12

export function useProgress() {
  const ref = useRef(null)

  useEffect(() => {
    const section = ref.current
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let progress = still ? 1 : 0
    let frame = 0

    const apply = () =>
      section.style.setProperty('--progress', progress.toFixed(4))

    if (still) {
      apply()
      return
    }

    const draw = () => {
      const top = section.getBoundingClientRect().top / innerHeight
      const target = Math.min(1, Math.max(0, (START - top) / (START - END)))
      progress += (target - progress) * SMOOTHING
      if (Math.abs(target - progress) < 0.001) progress = target
      apply()
      frame = progress === target ? 0 : requestAnimationFrame(draw)
    }

    const request = () => {
      frame ||= requestAnimationFrame(draw)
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
