import fashivly from '../../../assets/stores/fashivly-mobile.webp'
import glowxie from '../../../assets/stores/glowxie-mobile.webp'
import groomhere from '../../../assets/stores/groomhere-desktop.webp'
import notrace from '../../../assets/stores/notrace-desktop.webp'
import Heading from '../Heading/Heading.jsx'
import Words from '../Heading/Words.jsx'
import CodeDiet from './CodeDiet.jsx'
import Gauge from './Gauge.jsx'
import { trackPointer, useInView } from './hooks.js'
import styles from './SpeedSection.module.css'

const STORES = [
  { name: 'Groomhere', src: groomhere, width: 1500, height: 857 },
  { name: 'NoTrace', src: notrace, width: 1500, height: 855 },
  { name: 'Fashivly', src: fashivly, width: 360, height: 800 },
  { name: 'Glowxie', src: glowxie, width: 360, height: 810 },
]

function SpeedPanel() {
  const [ref, inView] = useInView()
  return (
    <article ref={ref} className={styles.speed} data-in={inView || undefined}>
      <div className={styles.intro}>
        <Heading as="h3" id="speed-heading" className={styles.heading}>
          <span>Optimized</span> <span>for fast loading.</span>
        </Heading>
        <p>
          Lean code. Fewer unnecessary scripts. No bloated builds. We engineer
          Shopify stores to stay fast as they scale.
        </p>
      </div>
      <Gauge />
      <CodeDiet />
    </article>
  )
}

function RevenuePanel() {
  const [ref, inView] = useInView()
  return (
    <article
      ref={ref}
      className={styles.revenue}
      data-in={inView || undefined}
      {...trackPointer}
    >
      <div className={styles.devices}>
        <div className={styles.collage}>
          {STORES.map(({ name, src, width, height }) => (
            <img
              key={name}
              className={styles[name.toLowerCase()]}
              src={src}
              width={width}
              height={height}
              alt={`${name} online store`}
              loading="lazy"
            />
          ))}
        </div>
      </div>
      <Heading as="h3">
        <strong>$50M+/mo</strong> in combined revenue across brands we actively
        support.
      </Heading>
    </article>
  )
}

function NowPanel() {
  const [ref, inView] = useInView()
  return (
    <article
      ref={ref}
      className={styles.now}
      data-in={inView || undefined}
      {...trackPointer}
    >
      <p className={styles.badge}>NO "3-5 business days" approach</p>
      <h3 data-words-in={inView || undefined}>
        <Words>No waiting around.</Words>
      </h3>
      <p>
        Fast-moving brands need a development team that moves just as fast!
      </p>
      <p>
        From quick fixes to new functionality, experiments and performance
        improvements, NittingWeb is there when you need us.
      </p>
      <p className={styles.shout}>
        <span className={styles.srOnly}>Now!</span>
        <span className={styles.letters} aria-hidden="true">
          {[...'Now!'].map((letter, i) => (
            <span key={letter} style={{ '--i': i }}>
              {letter}
            </span>
          ))}
        </span>
      </p>
    </article>
  )
}

export default function SpeedSection() {
  return (
    <section className={styles.section} aria-labelledby="speed-heading">
      <div className={styles.grid}>
        <SpeedPanel />
        <RevenuePanel />
        <NowPanel />
      </div>
    </section>
  )
}
