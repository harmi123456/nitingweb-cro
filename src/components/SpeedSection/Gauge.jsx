import { useRef } from 'react'
import { useCountUp, useInView } from './hooks.js'
import styles from './SpeedSection.module.css'

const SCORE = 99
const TICKS = Array.from({ length: 100 }, (_, i) => i + 1)
const DEGREES_PER_TICK = 2.2

export default function Gauge() {
  const [ref, inView] = useInView()
  const numberRef = useRef(null)

  useCountUp(inView, SCORE, 2200, (value) => {
    ref.current.style.setProperty('--score', value.toFixed(2))
    numberRef.current.textContent = Math.round(value)
  })

  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return
    const box = ref.current.getBoundingClientRect()
    const dx = event.clientX - (box.left + box.width / 2)
    const dy = event.clientY - (box.top + box.width / 2)
    const degrees = (Math.atan2(dx, -dy) * 180) / Math.PI
    ref.current.style.setProperty(
      '--near',
      (degrees / DEGREES_PER_TICK + 50.5).toFixed(1),
    )
  }
  const onPointerLeave = () => ref.current.style.removeProperty('--near')

  return (
    <div
      ref={ref}
      className={styles.gauge}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className={styles.ticks} aria-hidden="true">
        {TICKS.map((i) => (
          <span key={i} className={styles.tick} style={{ '--i': i }} />
        ))}
      </div>
      <div className={styles.reading}>
        <p className={styles.grade}>
          <span>A</span> Grade
        </p>
        <p className={styles.score}>
          <span className={styles.srOnly}>{SCORE}%</span>
          <span aria-hidden="true">
            <span ref={numberRef}>0</span>
            <sup>%</sup>
          </span>
        </p>
        <p className={styles.scoreLabel}>PageSpeed score</p>
      </div>
    </div>
  )
}
