import { useEffect, useState } from 'react'

const carousel = '(hover: none), (max-width: 639px)'

export function useCenteredSlide(listRef) {
  const [centered, setCentered] = useState(null)

  useEffect(() => {
    const query = matchMedia(carousel)
    let observer

    const connect = () => {
      observer?.disconnect()
      setCentered(null)
      if (!query.matches) return

      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach(({ isIntersecting, target }) =>
            setCentered((id) =>
              isIntersecting
                ? target.dataset.id
                : id === target.dataset.id
                  ? null
                  : id,
            ),
          ),
        { threshold: 0.75 },
      )
      listRef.current
        .querySelectorAll('[data-id]')
        .forEach((slide) => observer.observe(slide))
    }

    connect()
    query.addEventListener('change', connect)
    return () => {
      observer?.disconnect()
      query.removeEventListener('change', connect)
    }
  }, [listRef])

  return centered
}
