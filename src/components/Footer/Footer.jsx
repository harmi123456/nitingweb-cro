import { useState } from 'react'
import logo from '../../../assets/nittingweb-logo-white.png'
import Button from '../Button/Button.jsx'
import { CALL_URL } from '../Header/navigation.js'
import { trackPointer } from '../SpeedSection/hooks.js'
import { FOUNDED, SITE_URL, columns, legal, socials } from './footer.js'
import { useMobile } from './useMobile.js'
import { useReveal } from './useReveal.js'
import styles from './Footer.module.css'

const LETTERS = [...'NittingWeb']
const MIDDLE = (LETTERS.length - 1) / 2

const groups = socials.length
  ? [...columns, { title: 'Social', collapsible: true, links: socials }]
  : columns

function FooterLink({ label, href }) {
  const external = href.startsWith('http')
  return (
    <a
      className={styles.link}
      href={href}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
    >
      <span>{label}</span>
    </a>
  )
}

function Column({ group, index, open, onToggle }) {
  const { title, collapsible, links } = group
  const accordion = useMobile() && collapsible
  const id = `footer-${title.toLowerCase()}`

  return (
    <div
      className={collapsible && styles.collapsible}
      data-open={open || undefined}
    >
      <h2 style={{ '--i': index * 2 + 1 }}>
        {accordion ? (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={onToggle}
          >
            {title}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        ) : (
          title
        )}
      </h2>
      <div id={id} className={styles.links}>
        <ul role="list">
          {links.map((link, row) => (
            <li key={link.label} style={{ '--i': index * 2 + row + 2 }}>
              {link.href === CALL_URL ? (
                <Button className={styles.call} href={link.href} size="small">
                  {link.label}
                </Button>
              ) : (
                <FooterLink {...link} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Wordmark() {
  const [ref, revealed] = useReveal(0.3)
  return (
    <div className={styles.wordmark} data-in={revealed} aria-hidden="true">
      <p ref={ref}>
        {LETTERS.map((letter, i) => (
          <span
            key={i}
            style={{ '--i': i, '--edge': Math.abs(i - MIDDLE) / MIDDLE }}
          >
            {letter}
          </span>
        ))}
      </p>
    </div>
  )
}

export default function Footer() {
  const [ref, revealed] = useReveal(0.12)
  const [open, setOpen] = useState(null)

  return (
    <footer
      ref={ref}
      className={styles.footer}
      role="contentinfo"
      data-in={revealed}
    >
      <div className={styles.panel} {...trackPointer}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#top" aria-label="NittingWeb, back to the top">
              <img src={logo} width="236" height="164" alt="" loading="lazy" />
            </a>
            <p>
              <strong>Handcrafted e-commerce websites</strong>
              Fast, flexible development backed by a team that stays involved
              long after launch.
            </p>
          </div>

          <nav className={styles.columns} aria-label="Footer">
            {groups.map((group, i) => (
              <Column
                key={group.title}
                group={group}
                index={i}
                open={open === group.title}
                onToggle={() =>
                  setOpen(open === group.title ? null : group.title)
                }
              />
            ))}
          </nav>
        </div>

        <div className={styles.base}>
          <p>
            © {FOUNDED}-{new Date().getFullYear()}{' '}
            <FooterLink label="NittingWeb" href={SITE_URL} />
          </p>
          {legal.map((link) => (
            <FooterLink key={link.label} {...link} />
          ))}
          <p>Shopify Plus Partner</p>
        </div>

        <Wordmark />
      </div>
    </footer>
  )
}
