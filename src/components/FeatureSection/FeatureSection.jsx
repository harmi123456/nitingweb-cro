import { useEffect, useLayoutEffect, useRef } from 'react'
import Button from '../Button/Button.jsx'
import { press } from '../Button/press.js'
import Heading from '../Heading/Heading.jsx'
import { features } from './features.jsx'
import { useDrift } from './useDrift.js'
import { useGlide } from './useGlide.js'
import styles from './FeatureSection.module.css'

const COPIES = [0, 1, 2]

export default function FeatureSection() {
  const scrollerRef = useRef(null)
  const listRef = useRef(null)

  useLayoutEffect(() => {
    const scroller = scrollerRef.current
    const first = listRef.current.children[features.length]
    scroller.scrollLeft =
      first.offsetLeft + first.offsetWidth / 2 - scroller.clientWidth / 2
  }, [])

  useDrift(scrollerRef, listRef, features.length)
  const glide = useGlide(scrollerRef, listRef, features.length)

  const handle = (direction) => (event) => {
    press(event.currentTarget)
    glide(direction)
  }

  useEffect(() => {
    const cards = [...listRef.current.children]
    const centered = new Set()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) centered.add(target)
          else centered.delete(target)
        }
        const active = [...centered].map(
          (card) => cards.indexOf(card) % features.length,
        )
        cards.forEach((card, i) =>
          card.toggleAttribute(
            'data-centered',
            active.includes(i % features.length),
          ),
        )
      },
      { root: scrollerRef.current, rootMargin: '0px -49.5% 0px -49.5%' },
    )
    for (const card of cards) observer.observe(card)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={styles.section} aria-labelledby="feature-heading">
      <header className={styles.header}>
        <p className={styles.badge}>Best-in-class</p>
        <Heading id="feature-heading" className={styles.heading}>
          Building <span className={styles.exact}>eComs</span> which actually
          convert!
        </Heading>
        <div className={styles.intro}>
          <p>We won’t stop working until you’re 100% satisfied!</p>
          <p>
            Fast, flexible development backed by a team that stays involved long
            after launch.
          </p>
        </div>
        <div className={styles.arrows} role="group" aria-label="Feature cards">
          <Button
            className={styles.previous}
            size="round"
            aria-label="Previous card"
            onClick={handle(-1)}
          />
          <Button size="round" aria-label="Next card" onClick={handle(1)} />
        </div>
      </header>

      <div className={styles.stage}>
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
                  className={styles.card}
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
      </div>
    </section>
  )
}
