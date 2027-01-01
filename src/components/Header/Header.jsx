import { useEffect, useRef } from 'react'
import logo from '../../../assets/nittingweb-logo-white.png'
import partnerLogo from '../../../assets/Shopify-plus-partner-logo.png'
import { CALL_URL, navigation } from './navigation.js'
import {
  CloseIcon,
  MenuIcon,
  RocketIcon,
  SearchIcon,
} from './icons.jsx'
import MegaMenu from './MegaMenu.jsx'
import MobileWork from './MobileWork.jsx'
import SearchDialog from './SearchDialog.jsx'
import styles from './Header.module.css'

function Logos() {
  return (
    <span className={styles.logos}>
      <a href="/" className={styles.logo}>
        <img src={logo} width="236" height="164" alt="NittingWeb home" />
      </a>
      <span className={styles.partner}>
        <img src={partnerLogo} alt="Shopify Plus Partner" />
      </span>
    </span>
  )
}

function CallButton({ className = '' }) {
  return (
    <a
      href={CALL_URL}
      target="_blank"
      rel="noreferrer"
      className={`${styles.call} ${className}`}
    >
      Schedule a call
      <span className={styles.rocket}>
        <RocketIcon />
        <RocketIcon />
      </span>
    </a>
  )
}

export default function Header() {
  const menuRef = useRef(null)
  const searchRef = useRef(null)

  useEffect(() => {
    const desktop = matchMedia('(min-width: 1024px)')
    const onChange = () => desktop.matches && menuRef.current.close()
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  const closeMenu = () => menuRef.current.close()

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Logos />

        <nav className={styles.nav} aria-label="Main">
          {navigation.map(({ label, href, children }) =>
            children ? (
              <MegaMenu
                key={label}
                label={label}
                items={children}
                triggerClass={styles.item}
              />
            ) : (
              <a key={label} href={href} className={styles.item}>
                {label}
              </a>
            ),
          )}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.searchTrigger}
            onClick={() => searchRef.current.showModal()}
            aria-label="Search"
          >
            <SearchIcon />
            <span>Search</span>
          </button>
          <CallButton className={styles.barCall} />
          <button
            type="button"
            className={`${styles.iconButton} ${styles.hamburger}`}
            onClick={() => menuRef.current.showModal()}
            aria-label="Open menu"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      <dialog ref={menuRef} className={styles.menu} aria-label="Menu">
        <div className={styles.menuHeader}>
          <Logos />
          <button
            type="button"
            className={styles.iconButton}
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>
        <nav className={styles.menuNav} aria-label="Mobile">
          {navigation.map(({ label, href, children }) =>
            children ? (
              <MobileWork
                key={label}
                label={label}
                items={children}
                onNavigate={closeMenu}
              />
            ) : (
              <a key={label} href={href} onClick={closeMenu}>
                {label}
              </a>
            ),
          )}
        </nav>
        <CallButton className={styles.menuCall} />
      </dialog>

      <SearchDialog ref={searchRef} />
    </header>
  )
}
