export const CALL_URL = 'https://calendar.app.google/z3j4RsuAghUh5ve67'

export const navigation = [
  {
    label: 'Features',
    href: '#features',
    about: 'Building eComs which actually convert!',
  },
  {
    label: 'Speed',
    href: '#speed',
    about: 'Optimized for fast loading.',
  },
  {
    label: 'Services',
    href: '#services',
    about: 'Everything your store needs to convert.',
  },
  {
    label: 'Work',
    children: [
      {
        id: 'groomhere',
        group: 'Beauty & Grooming',
        label: 'Groomhere',
        href: '#our-work',
        about: 'D2C Brand',
      },
      {
        id: 'notrace',
        group: 'Beauty & Grooming',
        label: 'NoTrace',
        href: '#our-work',
        about: 'Beauty & Skincare',
      },
      {
        id: 'glowxie',
        group: 'Beauty & Grooming',
        label: 'Glowxie',
        href: '#our-work',
        about: 'Beauty & Personal Care',
      },
      {
        id: 'fashivly',
        group: 'Style & Recovery',
        label: 'Fashivly',
        href: '#our-work',
        about: 'Fashion Tech & Personal Styling',
      },
      {
        id: 'snooze',
        group: 'Style & Recovery',
        label: 'The Ultimate Snooze',
        href: '#our-work',
        about: 'Organic Mattresses',
      },
      {
        id: 'pillar',
        group: 'Style & Recovery',
        label: 'Pillar Performance',
        href: '#our-work',
        about: 'Sports Supplements',
      },
    ],
  },
  {
    label: 'CRO Process',
    href: '#cro-process',
    about: 'Research. Build. Test. Learn. Repeat.',
  },
  {
    label: 'Reviews',
    href: '#reviews',
    about: 'Brands love us, find out why below.',
  },
  {
    label: 'Contact Us',
    href: CALL_URL,
    about: 'Let’s find what’s holding your store back.',
  },
]

export const linkTo = (href) =>
  href.startsWith('http')
    ? { href, target: '_blank', rel: 'noreferrer' }
    : { href }

export const destinations = navigation.flatMap((item) => item.children ?? item)
