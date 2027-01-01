import { useEffect, useRef } from 'react'

const SPEED = 32
const RESUME_DELAY = 2000
const START_DELAY = 1200

export function useDrift(scrollerRef, listRef, setSize, paused) {
  const pausedRef = useRef(paused)
  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    const scroller = scrollerRef.current
    const list = listRef.current
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

    let frame = 0
    let last = 0
    let position = scroller.scrollLeft
    let resumeAt = 0
    let held = false
    let loopWidth = 0

    const measure = () => {
      const items = list.children
      loopWidth = items[setSize].offsetLeft - items[0].offsetLeft
    }

    const tick = (now) => {
      frame = requestAnimationFrame(tick)
      const elapsed = Math.min(now - last, 64)
      last = now

      if (Math.abs(scroller.scrollLeft - position) > 1.5) {
        position = scroller.scrollLeft
        resumeAt = now + RESUME_DELAY
        return
      }
      if (pausedRef.current || held || now < resumeAt || loopWidth <= 0) return

      position += (SPEED * elapsed) / 1000
      if (position >= loopWidth) position %= loopWidth
      scroller.scrollLeft = position
    }

    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }
    let visible = false
    const sync = () => {
      stop()
      if (visible && !reducedMotion.matches) {
        measure()
        last = performance.now()
        resumeAt = last + START_DELAY
        frame = requestAnimationFrame(tick)
      }
    }

    const hold = () => {
      held = true
    }
    const release = () => {
      held = false
    }
    const onEnter = (e) => e.pointerType === 'mouse' && hold()
    const onFocus = () => scroller.matches(':focus-visible') && hold()

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    const resize = new ResizeObserver(measure)

    visibility.observe(scroller)
    resize.observe(list)
    reducedMotion.addEventListener('change', sync)
    scroller.addEventListener('pointerenter', onEnter)
    scroller.addEventListener('pointerleave', release)
    scroller.addEventListener('focus', onFocus)
    scroller.addEventListener('blur', release)
    scroller.addEventListener('touchstart', hold, { passive: true })
    scroller.addEventListener('touchend', release)
    scroller.addEventListener('touchcancel', release)

    return () => {
      stop()
      visibility.disconnect()
      resize.disconnect()
      reducedMotion.removeEventListener('change', sync)
      scroller.removeEventListener('pointerenter', onEnter)
      scroller.removeEventListener('pointerleave', release)
      scroller.removeEventListener('focus', onFocus)
      scroller.removeEventListener('blur', release)
      scroller.removeEventListener('touchstart', hold)
      scroller.removeEventListener('touchend', release)
      scroller.removeEventListener('touchcancel', release)
    }
  }, [scrollerRef, listRef, setSize])
}
