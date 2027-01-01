import { useRef } from 'react'
import { useCountUp, useInView } from '../SpeedSection/hooks.js'
import Words from '../Heading/Words.jsx'
import Loop from './Loop.jsx'
import { rows } from './brands.js'
import { usePicks } from './usePicks.js'
import { useProximity } from './useProximity.js'
import styles from './BrandsSection.module.css'

const COUNT = rows.flat().length
const STARTS = rows.map((_, i) => rows.slice(0, i).flat().length)

export default function BrandsSection() {
  const [ref, inView] = useInView()
  const [headingRef, headingInView] = useInView()
  const numberRef = useRef(null)
  const picked = usePicks(ref, COUNT, headingInView)

  useProximity(ref, 'li')
  useCountUp(headingInView, 230, 1600, (value) => {
    numberRef.current.textContent = Math.round(value)
  })

  return (
    <section
      ref={ref}
      className={styles.section}
      data-in={inView || undefined}
      aria-labelledby="brands-heading"
    >
      <h2
        ref={headingRef}
        id="brands-heading"
        className={styles.heading}
        data-in={headingInView || undefined}
        data-words-in={headingInView || undefined}
      >
        <Words>
          <span className={styles.srOnly} data-still>
            230+{' '}
          </span>
          <span className={styles.count} aria-hidden="true" data-whole>
            <span ref={numberRef}>0</span>+
          </span>{' '}
          Brands chose{' '}
          <span className={styles.name}>
            NittingWeb
            <Loop width={600} height={150} className={styles.nameLoop} />
          </span>
        </Words>
      </h2>

      {rows.map((brands, r) => (
        <ul key={r} className={styles.row} style={{ '--r': r }}>
          {brands.map(({ name, src, width, height }, i) => (
            <li
              key={name}
              style={{ '--i': i, '--w': width, '--h': height }}
              data-picked={STARTS[r] + i === picked || undefined}
            >
              <img
                src={src}
                width={width}
                height={height}
                alt={name}
                loading="lazy"
              />
              <Loop width={width + 48} height={height + 40} />
            </li>
          ))}
        </ul>
      ))}
    </section>
  )
}
