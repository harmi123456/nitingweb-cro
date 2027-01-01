import styles from './Words.module.css'

export default function Words({ lines }) {
  let index = 0

  return lines.map((line) => (
    <span key={line} className={styles.line}>
      {line.split(' ').map((word) => (
        <span key={index}>
          <span className={styles.word} style={{ '--word': index++ }}>
            {word}
          </span>{' '}
        </span>
      ))}
    </span>
  ))
}
