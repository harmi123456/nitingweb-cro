import Button from '../Button/Button.jsx'
import { useInView } from '../SpeedSection/hooks.js'
import Words from './Words.jsx'
import { stores } from './opening.js'
import styles from './Screens.module.css'

export default function Screens() {
  const [ref, inView] = useInView()

  return (
    <section
      ref={ref}
      className={styles.screens}
      aria-labelledby="screens-heading"
      data-in={inView || undefined}
    >
      <div className={styles.stage}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>Fully bespoke, custom code</p>
          <h2 id="screens-heading" data-words-in={inView || undefined}>
            <Words lines={['Mobile first.', 'Fully Custom.']} />
          </h2>
          <p className={styles.text}>
            Smooth, lightweight animations that enhance the experience without
            slowing it down.
          </p>
          <div className={styles.action}>
            <Button href="#features">Learn more</Button>
          </div>
          <div className={styles.row} data-row>
            {stores.map(({ id, name, screen, screenSet }) => (
              <img
                key={id}
                className={styles.card}
                src={screen}
                srcSet={screenSet}
                sizes="(min-width: 760px) clamp(230px, 22vw, 360px), 264px"
                width="600"
                height="1298"
                draggable="false"
                alt={`${name} store on a phone`}
                data-card
              />
            ))}
            <span className={styles.frame} />
          </div>
        </div>
      </div>
    </section>
  )
}
