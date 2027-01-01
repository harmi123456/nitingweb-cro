import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import Button from '../Button/Button.jsx'
import Heading from '../Heading/Heading.jsx'
import { press } from '../Button/press.js'
import { useCountUp, useInView } from '../SpeedSection/hooks.js'
import { counters, reviews } from './reviews.js'
import { slideOpen } from './slideOpen.js'
import { useScrollTint } from './useScrollTint.js'
import styles from './ReviewsSection.module.css'

const WIDE = '(min-width: 900px)'
const READING_PACE = 26
const HALF = Math.floor(reviews.length / 2)

const wrap = (index) => (index + reviews.length) % reviews.length
const sideOf = (index, active) =>
  Math.sign(wrap(index - active + HALF) - HALF)

const subscribe = (onChange) => {
  const query = matchMedia(WIDE)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}
const isWide = () => matchMedia(WIDE).matches

const lengthOf = ({ text }) => text.join('').length

function toneOf(review) {
  const length = lengthOf(review)
  if (length < 120) return styles.loud
  return length < 320 || !review.headline ? styles.clear : ''
}

function Counter({ value, label, active }) {
  const ref = useRef(null)
  useCountUp(active, value, 1600, (current) => {
    ref.current.textContent = Math.round(current)
  })

  return (
    <p>
      <strong>
        <span ref={ref}>{value}</span>+
      </strong>
      {label}
    </p>
  )
}

function Paragraph({ children }) {
  return (
    <p>
      {children
        .split(/\[\[|\]\]/)
        .map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}
    </p>
  )
}

function Arrows({ onMove }) {
  const handle = (step) => (event) => {
    press(event.currentTarget)
    onMove(step)
  }

  return (
    <div className={styles.arrows} role="group" aria-label="Testimonials">
      <Button
        className={styles.previous}
        size="round"
        aria-label="Previous testimonial"
        onClick={handle(-1)}
      />
      <Button
        size="round"
        aria-label="Next testimonial"
        onClick={handle(1)}
      />
    </div>
  )
}

function Review({ review, index, side, open, running, onSelect, onFinish }) {
  const { id, name, role, avatar, headline, text } = review

  return (
    <li
      className={styles.review}
      data-open={open || undefined}
      style={{ '--row': index + 1, '--side': side }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`review-${id}`}
        onClick={onSelect}
      >
        <span
          className={styles.stitch}
          data-running={running || undefined}
          style={{ '--time': `${6000 + lengthOf(review) * READING_PACE}ms` }}
          onAnimationEnd={onFinish}
        />
        <img src={avatar} width="128" height="128" alt="" loading="lazy" />
        <span className={styles.author}>
          <strong>{name}</strong>
          {role && <small>{role}</small>}
        </span>
      </button>
      <div
        id={`review-${id}`}
        className={`${styles.panel} ${toneOf(review)}`}
        inert={!open}
      >
        <blockquote>
          {headline && <h3>{headline}</h3>}
          {text.map((paragraph) => (
            <Paragraph key={paragraph}>{paragraph}</Paragraph>
          ))}
        </blockquote>
      </div>
    </li>
  )
}

export default function ReviewsSection() {
  const sectionRef = useScrollTint()
  const [introRef, introInView] = useInView()
  const [stageRef, stageInView] = useInView()
  const wide = useSyncExternalStore(subscribe, isWide)
  const [active, setActive] = useState(0)
  const [collapsed, setCollapsed] = useState(false)
  const [touring, setTouring] = useState(true)
  const [moved, setMoved] = useState(false)
  const releaseRef = useRef(null)

  useEffect(() => () => releaseRef.current?.(), [])

  const show = (index, { closing = false, pinned = false } = {}) => {
    const apply = () => {
      setTouring(false)
      setActive(index)
      setCollapsed(closing)
    }
    if (wide) return apply()
    releaseRef.current = slideOpen({
      stage: stageRef.current,
      index,
      apply: () => flushSync(apply),
      pinned,
      stop: releaseRef.current,
    })
  }

  const select = (index) =>
    show(index, { closing: !wide && index === active && !collapsed })

  const move = (step) => {
    show(wrap(active + step), { pinned: true })
    setMoved(true)
  }

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="reviews-heading"
    >
      <div
        ref={introRef}
        className={styles.intro}
        data-in={introInView || undefined}
      >
        <Heading id="reviews-heading">
          <span>Brands love us,</span> <span>find out why below.</span>
        </Heading>
        <div className={styles.counters}>
          {counters.map((counter) => (
            <Counter key={counter.label} {...counter} active={introInView} />
          ))}
        </div>
      </div>

      <ul
        ref={stageRef}
        className={styles.stage}
        data-in={stageInView || undefined}
        role="list"
      >
        {reviews.map((review, index) => (
          <Review
            key={review.id}
            review={review}
            index={index}
            side={sideOf(index, active)}
            open={index === active && (wide || !collapsed)}
            running={wide && touring && stageInView && index === active}
            onSelect={() => select(index)}
            onFinish={() => setActive(wrap(index + 1))}
          />
        ))}
      </ul>

      <Arrows onMove={move} />
      <span className={styles.status} role="status">
        {moved &&
          `${reviews[active].name}, ${active + 1} of ${reviews.length}`}
      </span>
    </section>
  )
}
