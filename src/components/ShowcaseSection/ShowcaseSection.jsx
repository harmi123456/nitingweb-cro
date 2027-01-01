import { useState } from 'react'
import Button from '../Button/Button.jsx'
import { CALL_URL } from '../Header/navigation.js'
import Heading from '../Heading/Heading.jsx'
import { usePageScroll } from '../ProjectsSection/usePageScroll.js'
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

function Device({ src, playing }) {
  const { frameRef, pageRef } = usePageScroll(playing)

  return (
    <div ref={frameRef} className={styles.screen}>
      <img ref={pageRef} src={src} alt="" loading="lazy" decoding="async" />
    </div>
  )
}

function Tile({ name, category, tone, size, art, images }) {
  const [hovered, setHovered] = useState(false)

  return (
    <li
      className={styles[size]}
      style={{ '--tone': tone }}
      data-watch
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <div className={`${styles.art} ${styles[art]}`}>
        {art === 'device' ? (
          <Device src={images[0]} playing={hovered} />
        ) : (
          images.map((src) => (
            <img key={src} src={src} alt="" loading="lazy" decoding="async" />
          ))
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
            <div className={styles.head} data-watch>
              <Heading as="h3" className={styles.heading}>
                {title[0]}
                <br />
                {title[1]}
                <span className={styles.count} aria-hidden="true" data-whole>
                  {items.length}
                </span>
              </Heading>
              <div className={styles.talk}>
                <Button href={CALL_URL}>Let's Talk</Button>
              </div>
            </div>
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
