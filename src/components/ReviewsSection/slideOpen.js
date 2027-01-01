const TIMING = { duration: 600, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' }
const HEADER_SPACE = 92
const ARROW_SPACE = 100

const topOf = (element) => element.getBoundingClientRect().top

function measure(stage, rows) {
  const tops = rows.map(({ row }) => topOf(row))
  const end =
    stage.getBoundingClientRect().bottom +
    parseFloat(getComputedStyle(stage).marginBottom)
  const shown = rows.map(({ button }, i) =>
    Math.max(0, (tops[i + 1] ?? end) - tops[i] - button.offsetHeight),
  )
  return { tops, end, shown }
}

function restingTop(from, height) {
  const lowest = innerHeight - ARROW_SPACE - height
  return Math.max(HEADER_SPACE, Math.min(from, lowest))
}

export function slideOpen({ stage, index, apply, pinned, stop }) {
  const root = document.documentElement
  const rows = [...stage.children].map((row) => ({
    row,
    button: row.firstElementChild,
    panel: row.lastElementChild,
  }))
  const before = measure(stage, rows)

  stop?.()
  root.style.overflowAnchor = 'none'
  apply()

  const { row } = rows[index]
  const opened = 'open' in row.dataset
  const from = before.tops[index]
  const target = pinned
    ? HEADER_SPACE
    : opened
      ? restingTop(from, row.offsetHeight)
      : from
  scrollBy({ top: topOf(row) - target, behavior: 'instant' })

  const animations = []
  const release = () => {
    animations.forEach((animation) => animation.cancel())
    rows.forEach(({ row }) => row.removeAttribute('data-leaving'))
    root.style.overflowAnchor = ''
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    release()
    return release
  }

  const after = measure(stage, rows)
  const animate = (element, frames, options) =>
    animations.push(element.animate(frames, { ...TIMING, ...options }))

  rows.forEach(({ row, button, panel }, i) => {
    const shift = before.tops[i] - after.tops[i]
    animate(row, {
      transform: [`translateY(${shift}px)`, 'translateY(0)'],
    })

    const growth = after.shown[i] - before.shown[i]
    if (Math.abs(growth) < 0.5) return
    row.toggleAttribute('data-leaving', !('open' in row.dataset))

    const quote = panel.firstElementChild
    const hidden = ({ shown }) =>
      `inset(0 0 ${Math.max(0, quote.offsetHeight - shown[i])}px)`
    const thread = { bottom: [`${growth}px`, '0px'] }
    animate(quote, { clipPath: [hidden(before), hidden(after)] })
    animate(button, thread, { pseudoElement: '::before' })
    animate(button.firstElementChild, thread)
  })
  animate(stage, {
    marginBottom: [`${before.end - after.end}px`, '0px'],
  })

  Promise.all(animations.map(({ finished }) => finished)).then(
    release,
    () => {},
  )
  return release
}
