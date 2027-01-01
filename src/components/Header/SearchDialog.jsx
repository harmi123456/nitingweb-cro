import { useState } from 'react'
import { destinations, linkTo } from './navigation.js'
import { CloseIcon, SearchIcon } from './icons.jsx'
import styles from './Header.module.css'

export default function SearchDialog({ ref }) {
  const [query, setQuery] = useState('')

  const words = query.trim().toLowerCase().split(/\s+/)
  const results = destinations.filter(({ label, about }) => {
    const text = `${label} ${about}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })

  const close = () => ref.current.close()

  return (
    <dialog
      ref={ref}
      className={styles.search}
      aria-label="Search"
      onClose={() => setQuery('')}
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <form
        className={styles.searchForm}
        onSubmit={(event) => {
          event.preventDefault()
          if (!results.length) return
          close()
          const { href, target = '_self' } = linkTo(results[0].href)
          window.open(href, target, target === '_blank' ? 'noreferrer' : '')
        }}
      >
        <SearchIcon />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search"
          aria-label="Search NittingWeb"
          autoComplete="off"
          autoFocus
        />
        <button
          type="button"
          className={styles.iconButton}
          onClick={close}
          aria-label="Close search"
        >
          <CloseIcon />
        </button>
      </form>
      <ul className={styles.results} role="list">
        {results.map(({ label, about, href }) => (
          <li key={label}>
            <a {...linkTo(href)} onClick={close}>
              <span>{label}</span>
              <small>{about}</small>
            </a>
          </li>
        ))}
      </ul>
      <p className={styles.empty} role="status">
        {results.length === 0 && 'Nothing matches. Try “speed” or “skincare”.'}
      </p>
    </dialog>
  )
}
