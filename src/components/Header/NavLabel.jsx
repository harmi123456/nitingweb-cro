import styles from './Header.module.css'

export default function NavLabel({ children }) {
  return (
    <span className={styles.navLabel}>
      <span className={styles.roll}>
        <span data-label={children}>{children}</span>
      </span>
    </span>
  )
}
