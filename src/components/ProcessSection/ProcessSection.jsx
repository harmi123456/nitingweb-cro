import { CALL_URL } from '../Header/navigation.js'
import { useInView } from '../SpeedSection/hooks.js'
import Dashboard from './Dashboard.jsx'
import { STEPS, TALL, WIDE, tallPath, widePath } from './thread.js'
import { useThread } from './useThread.js'
import styles from './ProcessSection.module.css'

const GUESS = ["We don't", 'guess.']
const SCATTER = [
  [-14, 30, -18],
  [22, -26, 14],
  [0, 0, 0],
  [-30, 18, 24],
  [16, 38, -12],
  [-8, -34, 20],
  [26, 12, -28],
  [10, -20, 16],
]

const percent = (value, total) => `${((value / total) * 100).toFixed(2)}%`

function Rising({ children, delay = 0 }) {
  return children.split(' ').map((word, i) => (
    <span key={i}>
      <span className={styles.mask} style={{ '--i': i + delay }}>
        <span>{word}</span>
      </span>{' '}
    </span>
  ))
}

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
      <h2 id="process-heading" className={styles.heading}>
        <span>
          <Rising>We build for conversion</Rising>
        </span>
        <span>
          <Rising delay={3}>Not just for looks.</Rising>
        </span>
      </h2>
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
          <a href={CALL_URL} target="_blank" rel="noreferrer">
            <span>Let's Talk</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17 17 7M8.5 7H17v8.5" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}

function Proof() {
  const [ref, inView] = useInView()
  let index = 0

  return (
    <div ref={ref} className={styles.proof} data-in={inView || undefined}>
      <h3 className={styles.verdict}>
        <span className={styles.srOnly}>We don't guess. We test.</span>
        {GUESS.map((line) => (
          <span key={line} className={styles.line} aria-hidden="true">
            {[...line].map((letter, i) => {
              const [x, y, turn] = SCATTER[index % SCATTER.length]
              return (
                <span
                  key={i}
                  style={{
                    '--i': index++,
                    '--dx': `${x}px`,
                    '--dy': `${y}px`,
                    '--turn': `${turn}deg`,
                  }}
                >
                  {letter}
                </span>
              )
            })}
          </span>
        ))}
        <span className={styles.test} aria-hidden="true">
          We test.
        </span>
      </h3>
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
