import Button from '../Button/Button.jsx'
import Heading from '../Heading/Heading.jsx'
import { CALL_URL } from '../Header/navigation.js'
import { useInView } from '../SpeedSection/hooks.js'
import Dashboard from './Dashboard.jsx'
import { STEPS, TALL, WIDE, tallPath, widePath } from './thread.js'
import { useThread } from './useThread.js'
import styles from './ProcessSection.module.css'

const percent = (value, total) => `${((value / total) * 100).toFixed(2)}%`

function Thread({ id, path, size, className }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${size.width} ${size.height}`}
      aria-hidden="true"
    >
      <mask
        id={id}
        maskUnits="userSpaceOnUse"
        x="-600"
        y="-100"
        width="2200"
        height="800"
      >
        <path className={styles.reveal} d={path} pathLength="1" />
      </mask>
      <g mask={`url(#${id})`}>
        <path className={styles.yarn} d={path} />
        <path className={styles.twist} d={path} />
      </g>
    </svg>
  )
}

function Intro() {
  const [ref, inView] = useInView()

  return (
    <div ref={ref} className={styles.intro} data-in={inView || undefined}>
      <p className={styles.badge}>Our CRO Process</p>
      <Heading id="process-heading" className={styles.heading}>
        <span>We build for conversion</span> <span>Not just for looks.</span>
      </Heading>
      <div className={styles.aside}>
        <p>
          Every custom build is engineered around speed, checkout flow, and
          data! Then tested tirelessly until it actually converts better
        </p>
        <div className={styles.talk}>
          <p>
            <span>Like what you see?</span>
            <strong>Let's talk about your store.</strong>
          </p>
          <Button href={CALL_URL}>Let's Talk</Button>
        </div>
      </div>
    </div>
  )
}

function Proof() {
  const [ref, inView] = useInView()

  return (
    <div ref={ref} className={styles.proof} data-in={inView || undefined}>
      <Heading as="h3" className={styles.verdict}>
        <span className={styles.line}>We Don't</span>{' '}
        <span className={styles.line}>Guess.</span>{' '}
        <span className={styles.test}>We Test.</span>
      </Heading>
      <div className={styles.reason}>
        <p>Every optimization starts with your customers and your data.</p>
        <p>
          We combine customer research, analytics, UX design and Shopify
          development to find what’s holding conversion back. Then test our way
          to better revenue, AOV and acquisition efficiency.
        </p>
      </div>
      <Dashboard />
    </div>
  )
}

export default function ProcessSection() {
  const { sectionRef, bandRef } = useThread()

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="process-heading"
    >
      <div className={styles.stage}>
        <Intro />
        <div ref={bandRef} className={styles.band}>
          <Thread
            id="thread-wide"
            className={styles.wide}
            path={widePath}
            size={WIDE}
          />
          <Thread
            id="thread-tall"
            className={styles.tall}
            path={tallPath}
            size={TALL}
          />
          <p>
            {STEPS.map(({ word, wide, tall }) => (
              <span
                key={word}
                data-word
                style={{
                  '--wx': percent(wide[0], WIDE.width),
                  '--wy': percent(wide[1], WIDE.height),
                  '--tx': percent(tall[0], TALL.width),
                  '--ty': percent(tall[1], TALL.height),
                }}
              >
                {word}{' '}
              </span>
            ))}
          </p>
        </div>
        <Proof />
      </div>
    </section>
  )
}
