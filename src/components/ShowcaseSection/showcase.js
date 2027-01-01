import fashivlyPhone from '../../../assets/showcase/fashivly-phone.webp'
import fashivlyWordmark from '../../../assets/showcase/fashivly-wordmark.webp'
import glowxieModel from '../../../assets/showcase/glowxie-model.webp'
import groomhereCouple from '../../../assets/showcase/groomhere-couple.webp'
import groomhereKit from '../../../assets/showcase/groomhere-kit.webp'
import groomhereShave from '../../../assets/showcase/groomhere-shave.webp'
import pillarAthlete from '../../../assets/showcase/pillar-athlete.webp'
import notracePage from '../../../assets/sites/notrace-small.webp'
import snoozePage from '../../../assets/sites/snooze-small.webp'

export const groups = [
  {
    title: ['Beauty &', 'Grooming'],
    projects: [
      {
        name: 'GroomHere',
        category: 'D2C Brand',
        tone: '#ff7343',
        size: 'large',
        art: 'stack',
        images: [groomhereShave, groomhereKit, groomhereCouple],
      },
      {
        name: 'NoTrace Beauty',
        category: 'Beauty & Skincare',
        tone: '#c5c2ff',
        size: 'small',
        art: 'device',
        images: [notracePage],
      },
      {
        name: 'Glowxie',
        category: 'Beauty & Personal Care',
        tone: '#f3c3ec',
        size: 'medium',
        art: 'photo',
        images: [glowxieModel],
      },
    ],
  },
  {
    title: ['Style &', 'Recovery'],
    projects: [
      {
        name: 'Fashivly',
        category: 'Fashion Tech & Personal Styling',
        tone: '#faf2be',
        size: 'large',
        art: 'poster',
        images: [fashivlyWordmark, fashivlyPhone],
      },
      {
        name: 'The Ultimate Snooze',
        category: 'Organic Mattresses',
        tone: '#e3c19c',
        size: 'small',
        art: 'device',
        images: [snoozePage],
      },
      {
        name: 'Pillar Performance',
        category: 'Sports Supplements',
        tone: '#c9ea5a',
        size: 'medium',
        art: 'photo',
        images: [pillarAthlete],
      },
    ],
  },
]

export const projects = groups.flatMap((group) => group.projects)
