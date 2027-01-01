import { useEffect, useRef } from 'react'
import logo from '../../../assets/nittingweb-logo-white.png'
import partnerLogo from '../../../assets/Shopify-plus-partner-logo.png'
import Button from '../Button/Button.jsx'
import { CALL_URL, linkTo, navigation } from './navigation.js'
import { CloseIcon, MenuIcon, SearchIcon } from './icons.jsx'
import MegaMenu from './MegaMenu.jsx'
import MobileWork from './MobileWork.jsx'
import NavLabel from './NavLabel.jsx'
import { srcSet } from '../../srcSet.js'
import SearchDialog from './SearchDialog.jsx'
import { useActiveSection } from './useActiveSection.js'
import styles from './Header.module.css'

const WORK = '#our-work'

function Logos() {
  return (
    <span className={styles.logos}>
      <a href="/" className={styles.logo}>
        <img src={logo} width="236" height="164" alt="NittingWeb home" />
      </a>
      <span className={styles.partner}>
        <img
          src={partnerLogo}
          srcSet={srcSet('partner-logo/partner-logo', partnerLogo, 597)}
          sizes="153px"
          alt="Shopify Plus Partner"
        />
      </span>
    </span>
  )
}

const sections = navigation
  .map(({ href }) => href ?? WORK)
  .filter((href) => href.startsWith('#'))

export default function Header() {
  const menuRef = useRef(null)
  const searchRef = useRef(null)
  const active = useActiveSection(sections)
  const current = (href) => (href === active ? 'location' : undefined)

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
                current={current(WORK)}
              />
            ) : (
              <a
                key={label}
                {...linkTo(href)}
                className={styles.item}
                aria-current={current(href)}
              >
                <NavLabel>{label}</NavLabel>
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
          <Button href={CALL_URL} size="small" className={styles.barCall}>
            Schedule a call
          </Button>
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
              <a
                key={label}
                {...linkTo(href)}
                aria-current={current(href)}
                onClick={closeMenu}
              >
                {label}
              </a>
            ),
          )}
        </nav>
        <div className={styles.menuCall}>
          <Button href={CALL_URL}>Schedule a call</Button>
        </div>
      </dialog>

      <SearchDialog ref={searchRef} />
    </header>
  )
}
