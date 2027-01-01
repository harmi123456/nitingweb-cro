import badge from '../../../assets/shopify-plus-badge.webp'
import Heading from '../Heading/Heading.jsx'
import { useInView } from '../SpeedSection/hooks.js'
import { useProgress } from './useProgress.js'
import styles from './ClosingSection.module.css'

const benefits = [
  {
    title: 'Higher Conversions',
    icon: <path d="M5.5 19v-6M12 19V5M18.5 19V9.5" strokeWidth="3.4" />,
  },
  {
    title: 'Faster Performance',
    icon: <path d="M13.2 3 5 13.6h6.2L10.8 21 19 10.4h-6.2z" />,
  },
  {
    title: 'Scalable Growth',
    icon: <path d="m12 3.5 8.5 4.3L12 12.1 3.5 7.8zM3.5 12l8.5 4.3 8.5-4.3M3.5 16.2l8.5 4.3 8.5-4.3" />,
  },
]

export default function ClosingSection({ children }) {
  const sectionRef = useProgress()
  const [talkRef, talkInView] = useInView()

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="closing-heading"
    >
      <Heading id="closing-heading" className={styles.promise}>
        <span>Your store converts better,</span>{' '}
        <span>
          or we <span className={styles.stitched}>keep working!</span>
        </span>
      </Heading>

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
          <Heading>Let's find what's holding your store back.</Heading>
          <p>
            Whether you need a better Shopify build, faster experimentation or
            an ongoing CRO partner, let's talk about where the biggest
            opportunities are.
          </p>
        </div>
        <ul role="list" className={styles.benefits}>
          {benefits.map(({ title, icon }) => (
            <li key={title}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {icon}
              </svg>
              {title}
            </li>
          ))}
        </ul>
      </div>

      {children}
    </section>
  )
}
