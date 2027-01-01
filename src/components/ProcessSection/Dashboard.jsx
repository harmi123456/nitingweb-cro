import { useRef } from 'react'
import dashboard from '../../../assets/cro/dashboard.webp'
import { trackPointer } from '../SpeedSection/hooks.js'
import {
  DASHBOARD,
  pointOnVariant,
  variantEnd,
  variantPath,
} from './thread.js'
import styles from './ProcessSection.module.css'

export default function Dashboard() {
  const dotRef = useRef(null)

  const moveDot = ([x, y]) => {
    dotRef.current.style.transform = `translate(${x}px, ${y}px)`
  }

  return (
    <div
      className={styles.dashboard}
      onPointerMove={(event) => {
        trackPointer.onPointerMove(event)
        if (event.pointerType !== 'mouse') return
        const box = event.currentTarget.getBoundingClientRect()
        moveDot(
          pointOnVariant(
            ((event.clientX - box.left) / box.width) * DASHBOARD.width,
          ),
        )
      }}
      onPointerLeave={(event) => {
        trackPointer.onPointerLeave(event)
        moveDot(variantEnd)
      }}
    >
      <div className={styles.screen}>
        <img
          src={dashboard}
          width={DASHBOARD.width}
          height={DASHBOARD.height}
          alt="CRO dashboard showing an A/B test, with the variant earning more than the control"
          loading="lazy"
          decoding="async"
        />
        <svg
          viewBox={`0 0 ${DASHBOARD.width} ${DASHBOARD.height}`}
          aria-hidden="true"
        >
          <path d={variantPath} pathLength="1" />
          <g
            ref={dotRef}
            style={{
              transform: `translate(${variantEnd[0]}px, ${variantEnd[1]}px)`,
            }}
          >
            <circle r="22" />
            <circle r="10" />
          </g>
        </svg>
      </div>
    </div>
  )
}
