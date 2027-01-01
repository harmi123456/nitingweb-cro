import { useEffect, useRef } from 'react'

const SMOOTHING = 0.14
const RESTING_SCREEN = 2

const clamp = (value) => Math.min(1, Math.max(0, value))
const part = (value, start, end) => clamp((value - start) / (end - start))
const mix = (from, to, amount) => from + (to - from) * amount
const glide = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)
const settle = (t) => 1 - (1 - t) ** 3

export function useOpeningScroll() {
  const ref = useRef(null)

  useEffect(() => {
    const root = ref.current
    const find = (name) => root.querySelector(`[data-${name}]`)
    const intro = find('intro')
    const photo = find('photo')
    const screens = find('screens')
    const stage = find('stage')
    const content = find('content')
    const row = find('row')
    const cards = [...row.querySelectorAll('[data-card]')]
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches

    let size = {}
    let current = null
    let frame = 0

    const measure = () => {
      const width = root.clientWidth
      const height = stage.offsetHeight
      const header = width >= 1024 ? 96 : 68
      const spare = height - header - cards[0].offsetHeight
      const top = header + Math.max(18, spare / 2 - 8)
      size = {
        height,
        intro: intro.offsetHeight,
        pin: screens.offsetHeight - stage.offsetHeight,
        lift: Math.max(0, row.offsetTop - top),
        card: cards[0].offsetWidth,
      }
    }

    const placeCards = (position) => {
      const count = cards.length
      cards.forEach((card, i) => {
        let offset = i - position
        if (position >= RESTING_SCREEN) {
          offset = ((((offset + 3) % count) + count) % count) - 3
        }
        const distance = Math.abs(offset)
        const x = offset * size.card * 1.1
        const y = distance ** 1.3 * size.card * 0.1
        card.style.transform = `translate3d(${x}px, ${y}px, 0)`
        card.style.opacity = clamp((3 - distance) / 0.6)
      })
    }

    const draw = (scroll) => {
      const leave = clamp(scroll / size.intro)
      const pinned = clamp((scroll - size.intro) / size.pin)
      const exit = clamp((scroll - size.intro - size.pin) / size.height)
      const lift = glide(part(pinned, 0.04, 0.46)) * size.lift
      const position =
        mix(-3.4, RESTING_SCREEN, settle(part(leave, 0.5, 1))) +
        glide(part(pinned, 0.08, 0.46)) +
        glide(part(pinned, 0.58, 0.92)) +
        glide(part(exit, 0.04, 0.6))

      photo.style.transform = `translate3d(0, ${leave * size.intro * 0.18}px, 0)`
      content.style.transform = `translate3d(0, ${-lift}px, 0)`
      placeCards(position)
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

    const resize = new ResizeObserver(() => {
      measure()
      if (still) {
        placeCards(RESTING_SCREEN)
      } else {
        draw(current ?? -root.getBoundingClientRect().top)
        request()
      }
    })
    resize.observe(root)
    resize.observe(content)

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
    }
  }, [])

  return ref
}
