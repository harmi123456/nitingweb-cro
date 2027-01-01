import { useEffect, useRef } from 'react'
import photo from '../../../assets/opening/photo.webp'
import photoSmall from '../../../assets/opening/photo-small.webp'
import { srcSet } from '../../srcSet.js'
import Button from '../Button/Button.jsx'
import { CALL_URL } from '../Header/navigation.js'
import Words from './Words.jsx'
import styles from './Intro.module.css'

const LONGEST_WAIT = 1500

export default function Intro({ ready, onReady }) {
  const photoRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(onReady, LONGEST_WAIT)
    photoRef.current.decode().then(onReady, onReady)
    return () => clearTimeout(timer)
  }, [onReady])

  return (
    <section
      className={styles.intro}
      aria-labelledby="opening-heading"
      data-intro
      data-in={ready || undefined}
    >
      <picture className={styles.photo} data-photo>
        <source
          media="(max-width: 699px)"
          srcSet={srcSet('opening/photo-small', photoSmall, 900)}
          sizes="max(100vw, 50vh)"
        />
        <img
          ref={photoRef}
          src={photo}
          srcSet={srcSet('opening/photo', photo, 1920)}
          sizes="max(100vw, 150vh)"
          width="1920"
          height="1280"
          alt="Athlete with Pillar Performance products on a running track"
          fetchPriority="high"
        />
      </picture>
      <div className={styles.copy}>
        <h1 id="opening-heading" data-words-in={ready || undefined}>
          <Words
            lines={[
              'Blazing-Fast, High converting stores',
              'for ambitious D2C Brands',
            ]}
          />
        </h1>
        <p>Pixel-perfect. Founder-approved. 100% satisfaction guaranteed.</p>
        <div className={styles.actions}>
          <Button href={CALL_URL}>Schedule a call</Button>
          <Button href="#our-work" variant="secondary">
            Our work
          </Button>
        </div>
      </div>
    </section>
  )
}
