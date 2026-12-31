function Icon({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const features = [
  {
    title: 'Flexible Shopify 2.0 architecture',
    description:
      'Modular sections that give your team control without compromising the design.',
    icon: (
      <Icon>
        <rect x="3.5" y="3.5" width="7" height="7" />
        <rect x="3.5" y="13.5" width="7" height="7" />
        <rect x="13.5" y="13.5" width="7" height="7" />
        <path d="m17 2.5 4.5 4.5-4.5 4.5L12.5 7z" />
      </Icon>
    ),
  },
  {
    title: 'Less app dependency',
    description:
      'When custom code makes more sense than another monthly subscription, we build it.',
    icon: (
      <Icon>
        <path d="M3.5 7.5 6 3.5h12l2.5 4v13h-17zM3.5 7.5h17" />
        <path d="M9 7.5v7l3-1.7 3 1.7v-7" />
      </Icon>
    ),
  },
  {
    title: 'Purpose-built interactions',
    description:
      'Smooth, lightweight animations that enhance the experience without slowing it down.',
    icon: (
      <Icon>
        <path d="M13.5 2.5 5 13.5h6l-1 8 9-11.5h-6.2z" />
      </Icon>
    ),
  },
  {
    title: 'Fast response times',
    description: 'Growing brands move quickly. Your development team should too.',
    icon: (
      <Icon>
        <path d="M13.5 4.1a8.5 8.5 0 1 1-6.7 1.7" />
        <circle cx="10" cy="4" r="1.75" fill="currentColor" />
      </Icon>
    ),
  },
  {
    title: 'Git-controlled development',
    description:
      'Clean version control, safer releases and a reliable rollback path.',
    icon: (
      <Icon>
        <circle cx="7" cy="5" r="2.5" />
        <circle cx="7" cy="19" r="2.5" />
        <circle cx="17" cy="8" r="2.5" />
        <path d="M7 7.5v9M17 10.5c0 4-10 2-10 6" />
      </Icon>
    ),
  },
  {
    title: 'Long-term support',
    description:
      'Reliable ongoing development from a team built for fast-moving ecommerce brands.',
    icon: (
      <Icon>
        <path d="m12 3 2.75 5.7 6.25.85-4.55 4.35 1.12 6.2L12 17.1 6.43 20.1l1.12-6.2L3 9.55l6.25-.85z" />
      </Icon>
    ),
  },
]
