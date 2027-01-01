import { useMemo, useState } from 'react'
import { ChevronIcon } from './icons.jsx'
import { toGroups } from './workMenu.js'
import styles from './MobileWork.module.css'

export default function MobileWork({ label, items, onNavigate }) {
  const [open, setOpen] = useState(false)
  const groups = useMemo(() => toGroups(items), [items])

  return (
    <div className={styles.root} data-open={open || undefined}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-work"
        onClick={() => setOpen(!open)}
      >
        {label}
        <ChevronIcon />
      </button>
      <div id="mobile-work" className={styles.panel} inert={!open}>
        <div className={styles.inner}>
          {groups.map(({ title, entries }) => (
            <div key={title}>
              <p>{title}</p>
              {entries.map(({ id, label: name, about, href, thumb, index }) => (
                <a
                  key={id}
                  href={href}
                  style={{ '--i': index }}
                  onClick={onNavigate}
                >
                  <img src={thumb} width="224" height="168" alt="" />
                  <span>
                    {name}
                    <small>{about}</small>
                  </span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
