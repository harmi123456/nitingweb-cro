import { useEffect, useRef } from 'react'

const SECONDS_PER_SCREEN_WIDTH = 1.7
const reducedMotion = '(prefers-reduced-motion: reduce)'

export function usePageScroll(playing) {
  const frameRef = useRef(null)
  const pageRef = useRef(null)
  const barRef = useRef(null)
  const running = useRef([])

  useEffect(() => {
    const previous = running.current
    if (!playing && !previous.length) return

    const page = pageRef.current
    const bar = barRef.current
    const distance = page.offsetHeight - frameRef.current.clientHeight
    if (distance <= 0 || matchMedia(reducedMotion).matches) return

    const current = -new DOMMatrix(getComputedStyle(page).transform).m42
    const target = playing ? distance : 0
    const travel = Math.abs(target - current)
    if (travel < 1) {
      previous.forEach((animation) => animation.cancel())
      running.current = []
      return
    }

    const options = playing
      ? {
          duration:
            (travel / page.offsetWidth) * SECONDS_PER_SCREEN_WIDTH * 1000,
          delay: 150,
          easing: 'cubic-bezier(0.3, 0.1, 0.7, 0.9)',
          fill: 'both',
        }
      : {
          duration: Math.min(1400, 500 + travel * 0.3),
          easing: 'cubic-bezier(0.65, 0, 0.2, 1)',
          fill: 'both',
        }

    const scroll = page.animate(
      {
        transform: [`translateY(${-current}px)`, `translateY(${-target}px)`],
      },
      options,
    )
    const progress = bar?.animate(
      {
        transform: [
          `scaleX(${current / distance})`,
          `scaleX(${target / distance})`,
        ],
      },
      options,
    )
    previous.forEach((animation) => animation.cancel())
    running.current = progress ? [scroll, progress] : [scroll]
  }, [playing])

  return { frameRef, pageRef, barRef }
}
