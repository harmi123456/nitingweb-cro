import { useRef, useState } from 'react'
import Button from '../Button/Button.jsx'
import { CALL_URL } from '../Header/navigation.js'
import { useInView } from '../SpeedSection/hooks.js'
import { projects } from './projects.js'
import { useCenteredSlide } from './useCenteredSlide.js'
import { usePageScroll } from './usePageScroll.js'
import styles from './ProjectsSection.module.css'

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 17 17 7M8.5 7H17v8.5" />
  </svg>
)

function SiteWindow({ project, index, playing, onEnter, onLeave }) {
  const { id, name, domain, href, tone, image, small, height } = project
  const { frameRef, pageRef, barRef } = usePageScroll(playing)

  return (
    <li
      className={styles.item}
      data-id={id}
      style={{ '--i': index, '--tone': tone, gridArea: id }}
    >
      <a
        className={styles.window}
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={`${name}, ${domain}`}
        data-playing={playing || undefined}
        onPointerEnter={(e) => e.pointerType === 'mouse' && onEnter()}
        onPointerLeave={onLeave}
        onFocus={(e) => e.target.matches(':focus-visible') && onEnter()}
        onBlur={onLeave}
      >
        <span className={styles.bar}>
          <span className={styles.name}>{name}</span>
          <span className={styles.domain}>{domain}</span>
          <Arrow />
          <span ref={barRef} className={styles.progress} />
        </span>
        <span ref={frameRef} className={styles.frame}>
          <span className={styles.zoom}>
            <img
              ref={pageRef}
              src={image}
              srcSet={`${small} 520w, ${image} 900w`}
              sizes={
                id === 'groomhere'
                  ? '(min-width: 640px) 46vw, 84vw'
                  : '(min-width: 640px) 32vw, 84vw'
              }
              width="900"
              height={height}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </span>
        </span>
      </a>
    </li>
  )
}

export default function ProjectsSection() {
  const [ref, inView] = useInView()
  const listRef = useRef(null)
  const centered = useCenteredSlide(listRef)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(null)
  const playingId = hovered ?? (inView && !paused ? centered : null)

  return (
    <section
      ref={ref}
      className={styles.section}
      data-in={inView || undefined}
      aria-labelledby="work-heading"
    >
      <div className={styles.stage}>
        <header className={styles.header}>
          <h2 id="work-heading">Work</h2>
          <button
            type="button"
            className={styles.toggle}
            aria-label={paused ? 'Play previews' : 'Pause previews'}
            onClick={() => setPaused(!paused)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={paused ? 'M8 5v14l11-7z' : 'M7 5h3v14H7zM14 5h3v14h-3z'} />
            </svg>
          </button>
          <a
            className={styles.cta}
            href={CALL_URL}
            target="_blank"
            rel="noreferrer"
            data-button-host
          >
            <span className={styles.message}>
              <span className={styles.question}>Like what you see?</span>{' '}
              <span className={styles.statement}>
                Let's talk about your store.
              </span>
            </span>{' '}
            <Button variant="contrast">Let's Talk</Button>
          </a>
        </header>

        <ul ref={listRef} className={styles.windows}>
          {projects.map((project, i) => (
            <SiteWindow
              key={project.id}
              project={project}
              index={i}
              playing={playingId === project.id}
              onEnter={() => setHovered(project.id)}
              onLeave={() =>
                setHovered((id) => (id === project.id ? null : id))
              }
            />
          ))}
        </ul>
      </div>
    </section>
  )
}
