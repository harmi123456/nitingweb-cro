import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useCountUp, useInView } from '../SpeedSection/hooks.js'
import { counters, reviews } from './reviews.js'
import { useScrollTint } from './useScrollTint.js'
import styles from './ReviewsSection.module.css'

const WIDE = '(min-width: 900px)'
const READING_PACE = 26
const HEADER_SPACE = 92
const OPENING_TIME = 740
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
  return (
    <div className={styles.arrows} role="group" aria-label="Testimonials">
      <button
        type="button"
        aria-label="Previous testimonial"
        onClick={() => onMove(-1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next testimonial"
        onClick={() => onMove(1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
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
  const [expanded, setExpanded] = useState([0])
  const [touring, setTouring] = useState(true)
  const [jump, setJump] = useState(null)

  useEffect(() => {
    if (!jump || isWide()) return
    const stage = stageRef.current
    const names = [...stage.querySelectorAll('button')]
    const offset = names
      .slice(0, jump.index)
      .reduce((total, name) => total + name.offsetHeight, 0)
    const align = () => {
      const top = stage.getBoundingClientRect().top + scrollY
      scrollTo({ top: top + offset - HEADER_SPACE })
    }
    align()
    const timer = setTimeout(align, OPENING_TIME)
    return () => clearTimeout(timer)
  }, [jump, stageRef])

  const select = (index) => {
    setTouring(false)
    setActive(index)
    setExpanded((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    )
  }

  const move = (step) => {
    const index = wrap(active + step)
    setTouring(false)
    setActive(index)
    setExpanded([index])
    setJump({ index })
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
        <h2 id="reviews-heading">
          <span>
            <span>Brands love us,</span>
          </span>{' '}
          <span>
            <span>find out why below.</span>
          </span>
        </h2>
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
            open={wide ? index === active : expanded.includes(index)}
            running={wide && touring && stageInView && index === active}
            onSelect={() => select(index)}
            onFinish={() => setActive(wrap(index + 1))}
          />
        ))}
      </ul>

      <Arrows onMove={move} />
      <span className={styles.status} role="status">
        {jump &&
          `${reviews[active].name}, ${active + 1} of ${reviews.length}`}
      </span>
    </section>
  )
}
