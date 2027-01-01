import fashivly from '../../../assets/sites/fashivly-thumb.webp'
import glowxie from '../../../assets/sites/glowxie-thumb.webp'
import groomhere from '../../../assets/sites/groomhere-thumb.webp'
import notrace from '../../../assets/sites/notrace-thumb.webp'
import pillar from '../../../assets/sites/pillar-thumb.webp'
import snooze from '../../../assets/sites/snooze-thumb.webp'
import { projects } from '../ProjectsSection/projects.js'

const thumbs = { fashivly, glowxie, groomhere, notrace, pillar, snooze }

export function toGroups(items) {
  const groups = new Map()
  items.forEach((item, index) => {
    const { tone, small, height } = projects.find(({ id }) => id === item.id)
    const entry = {
      ...item,
      index,
      tone,
      height,
      page: small,
      thumb: thumbs[item.id],
    }
    groups.set(item.group, [...(groups.get(item.group) ?? []), entry])
  })
  return [...groups].map(([title, entries]) => ({ title, entries }))
}
