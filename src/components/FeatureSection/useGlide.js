import { useEffect, useRef } from 'react'

const STIFFNESS = 120
const DAMPING = 2 * Math.sqrt(STIFFNESS)
const MAX_STEP = 1 / 30

export function useGlide(scrollerRef, listRef, setSize) {
  const glide = useRef({ frame: 0, goal: null })

  const stop = () => {
    cancelAnimationFrame(glide.current.frame)
    glide.current.goal = null
  }

  useEffect(() => {
    const scroller = scrollerRef.current
    scroller.addEventListener('wheel', stop, { passive: true })
    scroller.addEventListener('touchstart', stop, { passive: true })
    scroller.addEventListener('keydown', stop)
    return () => {
      stop()
      scroller.removeEventListener('wheel', stop)
      scroller.removeEventListener('touchstart', stop)
      scroller.removeEventListener('keydown', stop)
    }
  }, [scrollerRef])

  return (direction) => {
    const state = glide.current
    const scroller = scrollerRef.current
    const [first, second] = listRef.current.children
    const stride = second.offsetLeft - first.offsetLeft
    const origin =
      first.offsetLeft + first.offsetWidth / 2 - scroller.clientWidth / 2
    const loop = stride * setSize
    const limit = scroller.scrollWidth - scroller.clientWidth

    const moving = state.goal !== null
    let position = moving ? state.position : scroller.scrollLeft
    const index = ((moving ? state.goal : position) - origin) / stride
    const next =
      direction > 0 ? Math.floor(index + 0.25) + 1 : Math.ceil(index - 0.25) - 1
    let goal = origin + next * stride

    if (goal < 0 && position + loop <= limit) {
      goal += loop
      position += loop
    } else if (goal > limit && position >= loop) {
      goal -= loop
      position -= loop
    }
    goal = Math.min(Math.max(goal, 0), limit)

    cancelAnimationFrame(state.frame)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      scroller.scrollLeft = goal
      return
    }

    let velocity = moving ? state.velocity : 0
    let last = performance.now()
    Object.assign(state, { goal, position, velocity })

    const draw = (now) => {
      const elapsed = Math.min(Math.max(now - last, 0) / 1000, MAX_STEP)
      last = now
      velocity += (STIFFNESS * (goal - position) - DAMPING * velocity) * elapsed
      position += velocity * elapsed
      const settled = Math.abs(goal - position) < 0.5 && Math.abs(velocity) < 8
      scroller.scrollLeft = settled ? goal : position
      if (settled) return stop()
      Object.assign(state, { position, velocity })
      state.frame = requestAnimationFrame(draw)
    }
    state.frame = requestAnimationFrame(draw)
  }
}
