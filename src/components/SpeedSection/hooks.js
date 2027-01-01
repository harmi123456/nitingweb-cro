import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches

export function useInView() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setInView(true)
        observer.disconnect()
      },
      { rootMargin: '0px 0px -22% 0px' },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return [ref, inView]
}

export function useCountUp(active, target, duration, onFrame) {
  const callback = useRef(onFrame)
  useEffect(() => {
    callback.current = onFrame
  })

  useEffect(() => {
    if (!active) return
    if (prefersReducedMotion()) {
      callback.current(target)
      return
    }
    let frame
    let start
    const tick = (now) => {
      start ??= now
      const t = Math.min((now - start) / duration, 1)
      callback.current(target * (1 - (1 - t) ** 4))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, target, duration])
}

export const trackPointer = {
  onPointerMove(event) {
    if (event.pointerType !== 'mouse') return
    const el = event.currentTarget
    const box = el.getBoundingClientRect()
    const x = ((event.clientX - box.left) / box.width) * 2 - 1
    const y = ((event.clientY - box.top) / box.height) * 2 - 1
    el.style.setProperty('--x', x.toFixed(3))
    el.style.setProperty('--y', y.toFixed(3))
  },
  onPointerLeave(event) {
    event.currentTarget.style.removeProperty('--x')
    event.currentTarget.style.removeProperty('--y')
  },
}
