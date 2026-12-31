import { useEffect, useRef, useState } from 'react'
import { features } from './features.jsx'
import { useDrift } from './useDrift.js'
import styles from './FeatureSection.module.css'

// The set is repeated so the loop never runs out of cards on wide screens.
const COPIES = [0, 1, 2]

export default function FeatureSection() {
  const scrollerRef = useRef(null)
  const listRef = useRef(null)
  const [paused, setPaused] = useState(false)

  useDrift(scrollerRef, listRef, features.length, paused)

  // Touch screens have no hover, so the card crossing the centre lights up.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          target.toggleAttribute('data-centered', isIntersecting)
        }
      },
      { root: scrollerRef.current, rootMargin: '0px -49.5% 0px -49.5%' },
    )
    for (const card of listRef.current.children) observer.observe(card)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={styles.section} aria-labelledby="feature-heading">
      <header className={styles.header}>
        <p className={styles.badge}>Best-in-class</p>
        <h2 id="feature-heading" className={styles.heading}>
          Building eComs which actually convert!
        </h2>
        <div className={styles.intro}>
          <p>We won’t stop working until you’re 100% satisfied!</p>
          <p>
            Fast, flexible development backed by a team that stays involved long
            after launch.
          </p>
        </div>
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? 'Play card movement' : 'Pause card movement'}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {paused ? (
              <path d="M8 5.5v13l10.5-6.5z" />
            ) : (
              <path d="M7.5 6h3v12h-3zM13.5 6h3v12h-3z" />
            )}
          </svg>
        </button>
      </header>

      <div
        ref={scrollerRef}
        className={styles.scroller}
        role="region"
        aria-label="What you get"
        tabIndex={0}
      >
        <ul ref={listRef} className={styles.list}>
          {COPIES.map((copy) =>
            features.map(({ title, description, icon }) => (
              <li
                key={`${copy}-${title}`}
                className={copy ? `${styles.card} ${styles.copy}` : styles.card}
                aria-hidden={copy ? true : undefined}
              >
                <span className={styles.icon}>{icon}</span>
                <div className={styles.text}>
                  <h3 className={styles.title}>{title}</h3>
                  <p className={styles.description}>{description}</p>
                </div>
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  )
}
