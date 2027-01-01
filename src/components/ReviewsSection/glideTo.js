const INTERRUPTIONS = ['wheel', 'touchmove', 'pointerdown', 'keydown']
const SETTLE_TIME = 120

const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)

export function glideTo(element, duration, top) {
  const from = element.getBoundingClientRect().top
  const to = top ?? from
  const time = matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 1
    : duration
  const start = performance.now()
  let frame = 0

  const release = () => {
    cancelAnimationFrame(frame)
    for (const type of INTERRUPTIONS) removeEventListener(type, release)
  }

  const follow = (now) => {
    const progress = Math.min(Math.max((now - start) / time, 0), 1)
    const target = from + (to - from) * ease(progress)
    const drift = element.getBoundingClientRect().top - target
    if (Math.abs(drift) >= 0.5) scrollBy({ top: drift, behavior: 'instant' })
    if (now - start < time + SETTLE_TIME) frame = requestAnimationFrame(follow)
    else release()
  }

  for (const type of INTERRUPTIONS) {
    addEventListener(type, release, { passive: true })
  }
  frame = requestAnimationFrame(follow)
  return release
}
