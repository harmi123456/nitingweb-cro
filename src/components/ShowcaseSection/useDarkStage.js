import { useEffect } from 'react'

export function useDarkStage(ref) {
  useEffect(() => {
    const section = ref.current
    const observer = new IntersectionObserver(
      ([{ isIntersecting, boundingClientRect }]) =>
        section.toggleAttribute(
          'data-dark',
          isIntersecting || boundingClientRect.top > 0,
        ),
      { rootMargin: '-38% 0px 0px' },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [ref])
}
