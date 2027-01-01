import { useCallback, useState } from 'react'
import Intro from './Intro.jsx'
import Screens from './Screens.jsx'
import { useOpeningScroll } from './useOpeningScroll.js'
import styles from './Opening.module.css'

export default function Opening() {
  const ref = useOpeningScroll()
  const [ready, setReady] = useState(false)
  const start = useCallback(() => setReady(true), [])

  return (
    <div ref={ref} className={styles.opening}>
      <Intro ready={ready} onReady={start} />
      <Screens />
    </div>
  )
}
