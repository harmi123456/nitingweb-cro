import fashivly from '../../../assets/opening/fashivly.webp'
import glowxie from '../../../assets/opening/glowxie.webp'
import groomhere from '../../../assets/opening/groomhere.webp'
import notrace from '../../../assets/opening/notrace.webp'
import pillar from '../../../assets/opening/pillar.webp'
import snooze from '../../../assets/opening/snooze.webp'
import { srcSet } from '../../srcSet.js'
import { projects } from '../ProjectsSection/projects.js'

const screens = { groomhere, notrace, glowxie, fashivly, snooze, pillar }

export const stores = projects.map(({ id, name }) => ({
  id,
  name,
  screen: screens[id],
  screenSet: srcSet(`opening/${id}`, screens[id], 600),
}))
