import { CALL_URL, navigation } from '../Header/navigation.js'

export const SITE_URL = 'https://nittingweb.com'
export const FOUNDED = 2020

const pages = navigation
  .filter(({ href }) => href !== CALL_URL)
  .map(({ label, href }) => ({ label, href: href ?? '#our-work' }))

export const columns = [
  { title: 'Explore', collapsible: true, links: pages },
  {
    title: 'Services',
    collapsible: true,
    links: [
      { label: 'Shopify Builds', href: '#features' },
      { label: 'Speed Optimization', href: '#speed' },
      { label: 'CRO & A/B Testing', href: '#cro-process' },
      { label: 'Long-Term Support', href: '#features' },
    ],
  },
  {
    title: 'Contact',
    links: [{ label: 'Schedule a call', href: CALL_URL }],
  },
]

export const socials = []
export const legal = []
