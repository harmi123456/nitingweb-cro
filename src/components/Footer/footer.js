import { CALL_URL, navigation } from '../Header/navigation.js'

export const SITE_URL = 'https://nittingweb.com'
export const FOUNDED = 2020

const pages = navigation
  .filter(({ href }) => href !== CALL_URL)
  .map(({ label, href }) => ({ label, href: href ?? '#our-work' }))

export const columns = [
  { title: 'Explore', links: pages },
  {
    title: 'Services',
    links: [
      { label: 'Shopify builds', href: '#features' },
      { label: 'Speed optimization', href: '#speed' },
      { label: 'CRO & A/B testing', href: '#cro-process' },
      { label: 'Long-term support', href: '#features' },
    ],
  },
  {
    title: 'Contact',
    links: [{ label: 'Schedule a call', href: CALL_URL }],
  },
]

export const socials = []
export const legal = []
