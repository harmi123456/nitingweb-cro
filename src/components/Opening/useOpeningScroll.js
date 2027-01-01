import { useEffect, useRef } from 'react'

const SMOOTHING = 0.14
const RESTING_SCREEN = 2
const SLIDE_EVERY = 3000
const SLIDE_TIME = 900
const SPACING = 1.1
const DRAG_THRESHOLD = 40

const clamp = (value) => Math.min(1, Math.max(0, value))
const part = (value, start, end) => clamp((value - start) / (end - start))
const glide = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)

export function useOpeningScroll() {
  const ref = useRef(null)

  useEffect(() => {
    const root = ref.current
    const find = (name) => root.querySelector(`[data-${name}]`)
    const intro = find('intro')
    const photo = find('photo')
    const row = find('row')
    const cards = [...row.querySelectorAll('[data-card]')]
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches

    let size = {}
    let current = null
    let frame = 0
    let position = RESTING_SCREEN
    let sliding = 0
    let timer = 0
    let visible = false
    let drag = null

    const measure = () => {
      size = { intro: intro.offsetHeight, card: cards[0].offsetWidth }
    }

    const placeCards = () => {
      const count = cards.length
      cards.forEach((card, i) => {
        const offset = ((((i - position + 3) % count) + count) % count) - 3
        const distance = Math.abs(offset)
        const x = offset * size.card * SPACING
        const y = distance ** 1.3 * size.card * 0.1
        card.style.transform = `translate3d(${x}px, ${y}px, 0)`
        card.style.opacity = clamp((3 - distance) / 0.6)
      })
    }

    const draw = (scroll) => {
      const leave = clamp(scroll / size.intro)
      photo.style.transform = `translate3d(0, ${leave * size.intro * 0.18}px, 0)`
    }

    const tick = () => {
      const target = -root.getBoundingClientRect().top
      current ??= target
      current += (target - current) * SMOOTHING
      if (Math.abs(target - current) < 0.4) current = target
      draw(current)
      frame = current === target ? 0 : requestAnimationFrame(tick)
    }

    const request = () => {
      frame ||= requestAnimationFrame(tick)
    }

    const slideTo = (target) => {
      cancelAnimationFrame(sliding)
      if (still) {
        position = target
        placeCards()
        return
      }
      const from = position
      const start = performance.now()
      const step = (now) => {
        const progress = part(now - start, 0, SLIDE_TIME)
        position = from + (target - from) * glide(progress)
        placeCards()
        if (progress < 1) sliding = requestAnimationFrame(step)
      }
      sliding = requestAnimationFrame(step)
    }

    const pause = () => clearInterval(timer)

    const play = () => {
      pause()
      if (still || !visible || drag) return
      timer = setInterval(
        () => slideTo(Math.round(position) + 1),
        SLIDE_EVERY,
      )
    }

    const grab = (event) => {
      if (event.button !== 0) return
      cancelAnimationFrame(sliding)
      drag = { id: event.pointerId, x: event.clientX, from: position }
      row.setPointerCapture(event.pointerId)
      row.dataset.dragging = ''
      pause()
    }

    const move = (event) => {
      if (drag?.id !== event.pointerId) return
      position = drag.from - (event.clientX - drag.x) / (size.card * SPACING)
      placeCards()
    }

    const release = (event) => {
      if (drag?.id !== event.pointerId) return
      const distance = event.clientX - drag.x
      let target = Math.round(position)
      if (
        Math.abs(distance) > DRAG_THRESHOLD &&
        target === Math.round(drag.from)
      ) {
        target -= Math.sign(distance)
      }
      drag = null
      delete row.dataset.dragging
      slideTo(target)
      play()
    }

    row.addEventListener('pointerdown', grab)
    row.addEventListener('pointermove', move)
    row.addEventListener('pointerup', release)
    row.addEventListener('pointercancel', release)

    const playback = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      play()
    })
    playback.observe(row)

    const resize = new ResizeObserver(() => {
      measure()
      placeCards()
      if (!still) {
        draw(current ?? -root.getBoundingClientRect().top)
        request()
      }
    })
    resize.observe(root)
    resize.observe(row)

    const visibility = new IntersectionObserver(([entry]) => {
      if (still) return
      const listen = entry.isIntersecting
        ? addEventListener
        : removeEventListener
      listen('scroll', request, { passive: true })
      request()
    })
    visibility.observe(root)

    return () => {
      resize.disconnect()
      visibility.disconnect()
      removeEventListener('scroll', request)
      cancelAnimationFrame(frame)
      cancelAnimationFrame(sliding)
      pause()
      playback.disconnect()
      row.removeEventListener('pointerdown', grab)
      row.removeEventListener('pointermove', move)
      row.removeEventListener('pointerup', release)
      row.removeEventListener('pointercancel', release)
    }
  }, [])

  return ref
}
