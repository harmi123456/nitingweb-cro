import styles from './BrandsSection.module.css'

export default function Loop({ width, height, className = '' }) {
  const at = (x, y) => `${(x * width).toFixed(1)} ${(y * height).toFixed(1)}`
  const d = [
    `M${at(0.74, 0.07)}`,
    `C${at(0.36, 0.0)} ${at(0.02, 0.12)} ${at(0.02, 0.53)}`,
    `C${at(0.02, 0.9)} ${at(0.34, 0.99)} ${at(0.6, 0.97)}`,
    `C${at(0.88, 0.94)} ${at(0.99, 0.74)} ${at(0.98, 0.47)}`,
    `C${at(0.97, 0.16)} ${at(0.7, 0.01)} ${at(0.4, 0.13)}`,
  ].join('')

  return (
    <svg
      className={`${styles.loop} ${className}`}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={d} pathLength="1" />
    </svg>
  )
}
