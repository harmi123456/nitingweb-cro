import { useEffect } from 'react'

const REACH = 230

export function useProximity(ref, selector) {
  useEffect(() => {
    const root = ref.current
    const items = [...root.querySelectorAll(selector)]
    let frame = 0
    let mouse = null

    const update = () => {
      frame = 0
      const boxes = mouse && items.map((item) => item.getBoundingClientRect())
      items.forEach((item, i) => {
        if (!boxes) return item.style.removeProperty('--near')
        const { left, top, width, height } = boxes[i]
        const distance = Math.hypot(
          left + width / 2 - mouse.x,
          top + height / 2 - mouse.y,
        )
        const near = Math.max(0, 1 - distance / REACH)
        item.style.setProperty('--near', near.toFixed(2))
      })
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }
    const move = (event) => {
      if (event.pointerType !== 'mouse') return
      mouse = { x: event.clientX, y: event.clientY }
      schedule()
    }
    const leave = () => {
      mouse = null
      schedule()
    }

    root.addEventListener('pointermove', move)
    root.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', leave)
    }
  }, [ref, selector])
}
