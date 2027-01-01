import { useState } from 'react'
import Button from '../Button/Button.jsx'
import Heading from '../Heading/Heading.jsx'
import { trackPointer } from '../SpeedSection/hooks.js'
import { services } from './services.jsx'
import { useServicesScroll } from './useServicesScroll.js'
import styles from './ServicesSection.module.css'

const isWide = () => matchMedia('(min-width: 640px)').matches

function Service({ service, index, active, onActivate }) {
  const { title, href, icon, previews } = service
  const id = `service-${index}`

  const handleClick = (event) => {
    const byMouse = event.nativeEvent.pointerType === 'mouse'
    if (byMouse && isWide()) {
      document.getElementById(`${id}-link`).click()
      return
    }
    onActivate(active ? null : index)
  }

  return (
    <li
      data-reveal
      data-active={active || undefined}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse' && isWide()) onActivate(index)
      }}
    >
      <div className={styles.row} {...trackPointer}>
        <h3>
          <button
            type="button"
            aria-expanded={active}
            aria-controls={id}
            onClick={handleClick}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {icon}
            </svg>
            <span>{title}</span>
          </button>
        </h3>
        <div id={id} className={styles.reveal}>
          <div className={styles.inner}>
            <div className={styles.previews}>
              {previews.map(({ src, alt }, i) => (
                <span key={src} style={{ '--n': i }}>
                  <img
                    src={src}
                    width="240"
                    height="240"
                    alt={alt}
                    loading="lazy"
                  />
                </span>
              ))}
            </div>
            <Button
              id={`${id}-link`}
              className={styles.more}
              href={href}
              variant="secondary"
              size="small"
              aria-label={`Learn more about ${title}`}
            >
              Learn more
            </Button>
          </div>
        </div>
      </div>
    </li>
  )
}

export default function ServicesSection() {
  const ref = useServicesScroll()
  const [active, setActive] = useState(null)

  return (
    <section
      ref={ref}
      className={styles.section}
      aria-labelledby="services-heading"
    >
      <header className={styles.header} data-reveal>
        <p>Our services</p>
        <Heading id="services-heading">
          Everything your store needs to convert
        </Heading>
      </header>
      <ul
        role="list"
        className={styles.list}
        data-engaged={active !== null || undefined}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse' && isWide()) setActive(null)
        }}
      >
        {services.map((service, i) => (
          <Service
            key={service.title}
            service={service}
            index={i}
            active={active === i}
            onActivate={setActive}
          />
        ))}
      </ul>
    </section>
  )
}
