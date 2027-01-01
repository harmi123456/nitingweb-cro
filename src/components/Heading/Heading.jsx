import { useInView } from '../SpeedSection/hooks.js'
import Words from './Words.jsx'

export default function Heading({ as: Tag = 'h2', children, ...props }) {
  const [ref, inView] = useInView()

  return (
    <Tag ref={ref} data-words-in={inView || undefined} {...props}>
      <Words>{children}</Words>
    </Tag>
  )
}
