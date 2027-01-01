import { useEffect, useRef } from 'react'

export function useServicesScroll() {
  const ref = useRef(null)

  useEffect(() => {
    const section = ref.current

    const backdrop = new IntersectionObserver(
      ([{ isIntersecting, boundingClientRect }]) =>
        section.toggleAttribute(
          'data-dark',
          isIntersecting || boundingClientRect.top < 0,
        ),
      { rootMargin: '0px 0px -30% 0px' },
    )
    backdrop.observe(section)

    const reveals = new IntersectionObserver(
      (entries) =>
        entries
          .filter(({ isIntersecting }) => isIntersecting)
          .forEach(({ target }, i) => {
            target.style.setProperty('--order', i)
            target.toggleAttribute('data-shown', true)
            reveals.unobserve(target)
          }),
      { rootMargin: '0px 0px -12% 0px' },
    )
    section
      .querySelectorAll('[data-reveal]')
      .forEach((element) => reveals.observe(element))

    return () => {
      backdrop.disconnect()
      reveals.disconnect()
    }
  }, [])

  return ref
}
