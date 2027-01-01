import { useEffect, useRef } from 'react'

export function useVisible() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) =>
        target.toggleAttribute('data-visible', isIntersecting),
      ),
    )
    ref.current
      .querySelectorAll('[data-watch]')
      .forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return ref
}
