import styles from './Button.module.css'

export default function Button({
  href,
  variant = 'primary',
  size = 'regular',
  className = '',
  children,
  ...props
}) {
  const Tag = href ? 'a' : props.onClick ? 'button' : 'span'

  return (
    <Tag
      href={href}
      className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`}
      {...(Tag === 'button' && { type: 'button' })}
      {...(href?.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
      {...props}
    >
      {children}
      <svg viewBox="0 0 16 14" aria-hidden="true">
        <path d="M1 7h14M9.2 1.2 15 7l-5.8 5.8" />
      </svg>
    </Tag>
  )
}
