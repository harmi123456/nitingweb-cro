import { useRef } from 'react'
import { useCountUp, useInView } from './hooks.js'
import styles from './SpeedSection.module.css'

const SAVED = 43

const LINES = [
  [[22], [18, true], [30], [12, true], [18]],
  [[12], [34, true], [26], [20, true], [8]],
  [[25, true], [40], [10, true], [25]],
  [[18], [40, true], [20], [14, true], [8]],
  [[30], [24, true], [28], [18, true]],
]

export default function CodeDiet() {
  const [ref, inView] = useInView()
  const numberRef = useRef(null)

  useCountUp(inView, SAVED, 1600, (value) => {
    numberRef.current.textContent = Math.round(value)
  })

  return (
    <div ref={ref} className={styles.diet} data-in={inView || undefined}>
      <p className={styles.saved}>
        <span className={styles.srOnly}>{SAVED}%</span>
        <span aria-hidden="true">
          <span ref={numberRef}>0</span>
          <sup>%</sup>
        </span>
      </p>
      <p className={styles.savedLabel}>
        Less CSS and
        <br /> JS code files*
      </p>
      <div className={styles.code} aria-hidden="true">
        {LINES.map((line, row) => (
          <div key={row} className={styles.line} style={{ '--row': row }}>
            {line.map(([width, removed], i) => (
              <span
                key={i}
                className={removed ? styles.removed : undefined}
                style={{ '--w': `${width}%` }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
