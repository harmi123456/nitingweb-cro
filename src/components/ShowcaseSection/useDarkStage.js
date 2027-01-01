import { useEffect } from 'react'

export function useDarkStage(ref) {
  useEffect(() => {
    const section = ref.current
    const observer = new IntersectionObserver(
      ([entry]) => section.toggleAttribute('data-dark', entry.isIntersecting),
      { rootMargin: '-38% 0px -38% 0px' },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [ref])
}
