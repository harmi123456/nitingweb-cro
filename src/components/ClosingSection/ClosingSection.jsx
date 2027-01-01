import badge from '../../../assets/shopify-plus-badge.webp'
import Button from '../Button/Button.jsx'
import { CALL_URL } from '../Header/navigation.js'
import { useInView } from '../SpeedSection/hooks.js'
import { useProgress } from './useProgress.js'
import styles from './ClosingSection.module.css'

function Rising({ children, delay = 0 }) {
  return children.split(' ').map((word, i) => (
    <span key={i}>
      <span className={styles.mask} style={{ '--i': i + delay }}>
        <span>{word}</span>
      </span>{' '}
    </span>
  ))
}

export default function ClosingSection() {
  const sectionRef = useProgress()
  const [promiseRef, promiseInView] = useInView()
  const [talkRef, talkInView] = useInView()

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="closing-heading"
    >
      <h2
        ref={promiseRef}
        id="closing-heading"
        className={styles.promise}
        data-in={promiseInView || undefined}
      >
        <span>
          <Rising>Your store converts better,</Rising>
        </span>
        <span>
          <Rising delay={3}>or we</Rising>
          <span className={styles.stitched}>
            <Rising delay={5}>keep working!</Rising>
          </span>
        </span>
      </h2>

      <div
        ref={talkRef}
        className={styles.talk}
        data-in={talkInView || undefined}
      >
        <div className={styles.trust}>
          <img
            src={badge}
            width="500"
            height="232"
            alt="Shopify Plus Partner"
            loading="lazy"
          />
          <p>Join 230+ brands which already trust NittingWeb.</p>
        </div>
        <div className={styles.invite}>
          <h2>
            <Rising>Let's find what's holding your store back.</Rising>
          </h2>
          <p>
            Whether you need a better Shopify build, faster experimentation or
            an ongoing CRO partner, let's talk about where the biggest
            opportunities are.
          </p>
        </div>
        <div className={styles.call}>
          <Button href={CALL_URL} variant="contrast">
            Schedule a call
          </Button>
        </div>
      </div>
    </section>
  )
}
