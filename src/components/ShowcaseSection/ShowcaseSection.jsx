import { groups, projects } from './showcase.js'
import { useDarkStage } from './useDarkStage.js'
import { useTitleScene } from './useTitleScene.js'
import { useVisible } from './useVisible.js'
import styles from './ShowcaseSection.module.css'

const WORDS = ['Our', 'Work']
const TILTS = [-5, 15, 16, 12, -12, 10]

function Title() {
  const trackRef = useTitleScene()

  return (
    <div ref={trackRef} className={styles.track}>
      <div className={styles.pinned}>
        <h2
          id="showcase-heading"
          className={styles.title}
          aria-label={WORDS.join(' ')}
        >
          {WORDS.map((word) => (
            <span key={word} className={styles.word} aria-hidden="true">
              {[...word].map((letter) => (
                <span key={letter} data-letter>
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </h2>
        {projects.map(({ name, tone }, i) => (
          <span
            key={name}
            className={styles.pill}
            data-pill={TILTS[i]}
            style={{ '--tone': tone }}
            aria-hidden="true"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}

function Tile({ name, category, tone, size, art, images }) {
  const pictures = images.map((src) => (
    <img key={src} src={src} alt="" loading="lazy" decoding="async" />
  ))

  return (
    <li className={styles[size]} style={{ '--tone': tone }} data-watch>
      <div className={`${styles.art} ${styles[art]}`}>
        {art === 'device' ? (
          <div className={styles.screen}>{pictures}</div>
        ) : (
          pictures
        )}
      </div>
      <p>
        <strong>{name}</strong> — {category}
      </p>
    </li>
  )
}

export default function ShowcaseSection() {
  const ref = useVisible()
  useDarkStage(ref)

  return (
    <section
      ref={ref}
      className={styles.section}
      aria-labelledby="showcase-heading"
    >
      <Title />
      <div className={styles.groups}>
        {groups.map(({ title, projects: items }) => (
          <div key={title[0]}>
            <h3 className={styles.heading} data-watch>
              {title[0]}
              <br />
              {title[1]}
              <span aria-hidden="true">{items.length}</span>
            </h3>
            <ul className={styles.tiles}>
              {items.map((project) => (
                <Tile key={project.name} {...project} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
