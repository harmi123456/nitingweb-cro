import buildsFashivly from '../../../assets/services/builds-fashivly.webp'
import buildsGroomhere from '../../../assets/services/builds-groomhere.webp'
import buildsPillar from '../../../assets/services/builds-pillar.webp'
import croAov from '../../../assets/services/cro-aov.webp'
import croControl from '../../../assets/services/cro-control.webp'
import croRate from '../../../assets/services/cro-rate.webp'
import croRevenue from '../../../assets/services/cro-revenue.webp'
import croRoas from '../../../assets/services/cro-roas.webp'
import croVariant from '../../../assets/services/cro-variant.webp'
import customFashivly from '../../../assets/services/custom-fashivly.webp'
import customGroomhere from '../../../assets/services/custom-groomhere.webp'
import customNotrace from '../../../assets/services/custom-notrace.webp'
import speedFashivly from '../../../assets/services/speed-fashivly.webp'
import speedGlowxie from '../../../assets/services/speed-glowxie.webp'
import speedNotrace from '../../../assets/services/speed-notrace.webp'
import supportGlowxie from '../../../assets/services/support-glowxie.webp'
import supportGroomhere from '../../../assets/services/support-groomhere.webp'
import supportPillar from '../../../assets/services/support-pillar.webp'

export const services = [
  {
    title: 'Shopify builds',
    href: '#features',
    icon: (
      <path pathLength="1" d="M5 8h14l1 12.5H4zM8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5" />
    ),
    previews: [
      { src: buildsFashivly, alt: 'Fashivly store on a phone' },
      { src: buildsPillar, alt: 'Pillar Performance products' },
      { src: buildsGroomhere, alt: 'Groomhere shaving kit' },
    ],
  },
  {
    title: 'Speed optimization',
    href: '#speed',
    icon: (
      <path pathLength="1" d="M4.6 18.5a9 9 0 1 1 14.8 0M12 14l4-5M12 14h.01M6.5 13H7M12 7.5V8" />
    ),
    previews: [
      { src: speedGlowxie, alt: 'Glowxie mobile store' },
      { src: speedNotrace, alt: 'NoTrace products' },
      { src: speedFashivly, alt: 'Fashivly mobile store' },
    ],
  },
  {
    title: 'Conversion rate optimization (CRO)',
    href: '#cro-process',
    icon: <path pathLength="1" d="M3.5 4h17l-6.5 8v6.5l-4 2V12zM7 7.5h10" />,
    previews: [
      { src: croRate, alt: 'Conversion rate of 3.62%' },
      { src: croAov, alt: 'Average order value rising' },
      { src: croRoas, alt: 'Return on ad spend rising' },
    ],
  },
  {
    title: 'A/B testing & conversion analytics',
    href: '#cro-process',
    icon: (
      <path pathLength="1" d="M9.5 3h5M10.5 3v6.5L4.8 19a1.3 1.3 0 0 0 1.1 2h12.2a1.3 1.3 0 0 0 1.1-2l-5.7-9.5V3M7.5 15h9" />
    ),
    previews: [
      { src: croControl, alt: 'Control version of a page being tested' },
      { src: croVariant, alt: 'Variant B of a page being tested' },
      { src: croRevenue, alt: 'Revenue of the variant against the control' },
    ],
  },
  {
    title: 'Custom functionality',
    href: '#features',
    icon: <path pathLength="1" d="m8 7-5 5 5 5M16 7l5 5-5 5M13.8 4.5l-3.6 15" />,
    previews: [
      { src: customNotrace, alt: 'NoTrace subscribe and save option' },
      { src: customGroomhere, alt: 'Groomhere plan picker' },
      { src: customFashivly, alt: 'Fashivly saved collections' },
    ],
  },
  {
    title: 'Long-term support',
    href: '#features',
    icon: (
      <path pathLength="1" d="M4 14v-2a8 8 0 0 1 16 0v2M4 13.5h3v6H5.5A1.5 1.5 0 0 1 4 18zM20 13.5h-3v6h1.5A1.5 1.5 0 0 0 20 18z" />
    ),
    previews: [
      { src: supportPillar, alt: 'Pillar Performance athlete' },
      { src: supportGlowxie, alt: 'Glowxie model with two products' },
      { src: supportGroomhere, alt: 'Groomhere customers' },
    ],
  },
]
