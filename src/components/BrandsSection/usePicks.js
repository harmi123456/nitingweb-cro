import { useEffect, useState } from 'react'

const STEP = 2400

export function usePicks(ref, count, enabled) {
  const [picked, setPicked] = useState(-1)

  useEffect(() => {
    if (!enabled || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    let timer
    const next = () => setPicked((i) => (i < 0 ? 9 : (i + 17) % count))
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer)
      if (entry.isIntersecting) timer = setInterval(next, STEP)
    })
    observer.observe(ref.current)
    return () => {
      clearInterval(timer)
      observer.disconnect()
    }
  }, [ref, count, enabled])

  return picked
}
