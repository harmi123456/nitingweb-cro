import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronIcon } from './icons.jsx'
import { toGroups } from './workMenu.js'
import NavLabel from './NavLabel.jsx'
import { usePageScroll } from '../ProjectsSection/usePageScroll.js'
import styles from './MegaMenu.module.css'

const OPEN_DELAY = 70
const CLOSE_DELAY = 220
const STEPS = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }

function Scene({ tone, page, height, active, playing }) {
  const { frameRef, pageRef } = usePageScroll(playing)

  return (
    <div
      className={styles.scene}
      style={{ '--tone': tone }}
      data-active={active || undefined}
    >
      <div ref={frameRef} className={styles.page}>
        <img
          ref={pageRef}
          src={page}
          width="900"
          height={height}
          alt=""
          decoding="async"
        />
      </div>
    </div>
  )
}

export default function MegaMenu({ label, items, triggerClass, current }) {
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [active, setActive] = useState(items[0].id)
  const [hovered, setHovered] = useState(null)
  const rootRef = useRef(null)
  const buttonRef = useRef(null)
  const panelRef = useRef(null)
  const timer = useRef(0)
  const groups = useMemo(() => toGroups(items), [items])

  const show = (id) => {
    setActive(id)
    setHovered(id)
  }

  const toggle = (next, delay = 0) => {
    clearTimeout(timer.current)
    if (next) setLoaded(true)
    if (!delay) return setOpen(next)
    timer.current = setTimeout(() => setOpen(next), delay)
  }

  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event) => {
      if (!rootRef.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const onKeyDown = (event) => {
    if (event.key === 'Escape' && open) {
      toggle(false)
      buttonRef.current.focus()
      return
    }
    const step = STEPS[event.key]
    if (!step) return
    const links = [...panelRef.current.querySelectorAll('a')]
    const current = links.indexOf(document.activeElement)
    if (current === -1 && event.key !== 'ArrowDown') return
    event.preventDefault()
    toggle(true)
    const next = (current + step + links.length) % links.length
    requestAnimationFrame(() => links[next].focus({ preventScroll: true }))
  }

  return (
    <div
      ref={rootRef}
      className={styles.root}
      data-open={open || undefined}
      onPointerEnter={(e) =>
        e.pointerType === 'mouse' && toggle(true, open ? 0 : OPEN_DELAY)
      }
      onPointerLeave={(e) =>
        e.pointerType === 'mouse' && toggle(false, CLOSE_DELAY)
      }
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
          toggle(false)
        }
      }}
      onKeyDown={onKeyDown}
    >
      <button
        ref={buttonRef}
        type="button"
        className={`${triggerClass} ${styles.trigger}`}
        aria-expanded={open}
        aria-controls="work-menu"
        aria-current={current}
        onClick={(e) =>
          toggle(e.nativeEvent.pointerType === 'mouse' ? true : !open)
        }
      >
        <NavLabel>{label}</NavLabel>
        <ChevronIcon />
      </button>

      <div
        ref={panelRef}
        id="work-menu"
        className={styles.panel}
        inert={!open}
      >
        <div className={styles.columns}>
          {groups.map(({ title, entries }) => (
            <div key={title} className={styles.group}>
              <p style={{ '--i': entries[0].index }}>{title}</p>
              <ul role="list">
                {entries.map(({ id, label: name, about, href, tone, index }) => (
                  <li key={id} style={{ '--i': index + 1, '--tone': tone }}>
                    <a
                      href={href}
                      data-active={id === active || undefined}
                      onPointerEnter={() => show(id)}
                      onPointerLeave={() => setHovered(null)}
                      onFocus={() => show(id)}
                      onBlur={() => setHovered(null)}
                      onClick={() => toggle(false)}
                    >
                      <span className={styles.name}>{name}</span>
                      <small>{about}</small>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className={styles.preview}
          aria-hidden="true"
          onPointerEnter={() => setHovered(active)}
          onPointerLeave={() => setHovered(null)}
        >
          {loaded &&
            groups
              .flatMap(({ entries }) => entries)
              .map(({ id, tone, page, height }) => (
                <Scene
                  key={id}
                  tone={tone}
                  page={page}
                  height={height}
                  active={id === active}
                  playing={open && id === hovered}
                />
              ))}
        </div>
      </div>
    </div>
  )
}
