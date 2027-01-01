import { Children, cloneElement, isValidElement } from 'react'
import styles from '../Opening/Words.module.css'

function split(nodes, counter) {
  return Children.map(nodes, (node) => {
    if (typeof node === 'string') {
      return node.split(/(\s+)/).map((part, i) =>
        part.trim() ? (
          <span
            key={i}
            className={styles.word}
            style={{ '--word': counter.next++ }}
          >
            {part}
          </span>
        ) : (
          part
        ),
      )
    }
    if (!isValidElement(node) || typeof node.type !== 'string') return node

    const { children, className = '', style } = node.props
    if ('data-still' in node.props) return node
    if ('data-whole' in node.props) {
      return cloneElement(node, {
        className: `${className} ${styles.word}`,
        style: { ...style, '--word': counter.next++ },
      })
    }
    return children ? cloneElement(node, {}, split(children, counter)) : node
  })
}

export default function Words({ children }) {
  return split(children, { next: 0 })
}
