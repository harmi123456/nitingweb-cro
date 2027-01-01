import { useEffect, useState } from 'react'

export function useActiveSection(links) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          const href = `#${target.id}`
          setActive((current) =>
            isIntersecting ? href : current === href ? null : current,
          )
        }),
      { rootMargin: '-40% 0px -59% 0px' },
    )
    links.forEach((href) => {
      const section = document.querySelector(href)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [links])

  return active
}
