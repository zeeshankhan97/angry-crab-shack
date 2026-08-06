/** Central content model — edit copy here, not inside components. */

export const nav = [
  { label: 'Menu', to: '/menu' },
  { label: 'Locations', to: '/locations' },
  { label: 'Catering', to: '/catering' },
  { label: 'Gift Cards', to: '/gift-cards' },
  { label: 'Franchise', to: '/franchise' },
  { label: 'About Us', to: '/about', hasDropdown: true },
] as const

/** About Us dropdown items. */
export const aboutMenu = [
  { label: 'Our Story', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Press', to: '/press' },
  { label: 'Partners', to: '/partners' },
] as const

export const location = {
  name: 'Mesa, AZ',
  status: 'Open till 10pm',
}

export const hero = {
  title: 'Great Food With An Attitude',
  subtitle: 'Asian-Cajun seafood boils since 2013.',
  cta: 'Start Your Boil',
}

import kingCrabBowl from '../assets/images/king-crab-bowl.png'
import seafoodBoilBowl from '../assets/images/seafood-boil-bowl.png'
import laneSeafoodBoil from '../assets/images/lane-seafood-boil.png'
import laneBowls from '../assets/images/lane-bowls.png'
import laneLilOnes from '../assets/images/lane-lil-ones.png'
import laneAppetizers from '../assets/images/lane-appetizers.png'

export interface Promo {
  kicker: string
  title: string
  subtitle: string
  price: string
  priceKicker: string
  cta: string
  to: string
  image: string
  imageAlt: string
}

/**
 * Featured offers shown in the hero slider. Edit copy/prices here.
 * (Only the first is the real July offer — the rest are placeholders to
 * populate the slider; swap them for real promotions.)
 */
export const promos: Promo[] = [
  {
    kicker: 'Starting July 20, 2026',
    title: 'Eat Like a King',
    subtitle: 'Add a pound of King Crab',
    price: '$50',
    priceKicker: 'For only',
    cta: 'Start Your Boil',
    to: '/menu',
    image: kingCrabBowl,
    imageAlt: 'Steel bowl piled with king crab legs, shrimp, and corn',
  },
  {
    kicker: 'Every Weekend',
    title: 'Boil For Two',
    subtitle: 'A full seafood boil, made to share',
    price: '$45',
    priceKicker: 'For only',
    cta: 'Start Your Boil',
    to: '/menu',
    image: seafoodBoilBowl,
    imageAlt: 'Steel bowl piled with lobster, corn, potatoes, and shrimp',
  },
  {
    kicker: 'Weekday Lunch',
    title: 'Lucky Bowl',
    subtitle: 'Rice or noodle bowl plus a drink',
    price: '$15',
    priceKicker: 'For only',
    cta: 'Order Lunch',
    to: '/menu',
    image: laneBowls,
    imageAlt: 'A red bowl of noodles with chicken and vegetables',
  },
]

export type LaneAccent = 'boil' | 'bowls' | 'lilOnes' | 'apps'

export interface Lane {
  label: string
  image: string
  to: string
  /** Which set of yellow/white doodle accents decorates the card. */
  accent: LaneAccent
}

const laneDefs: Record<string, Lane> = {
  boil: { label: 'Seafood Boil', image: laneSeafoodBoil, to: '/menu#seafood-boil', accent: 'boil' },
  bowls: { label: 'Bowls', image: laneBowls, to: '/menu#bowls', accent: 'bowls' },
  lilOnes: { label: 'Lil’ Ones', image: laneLilOnes, to: '/menu#lil-ones', accent: 'lilOnes' },
  apps: { label: 'Appetizers', image: laneAppetizers, to: '/menu#appetizers', accent: 'apps' },
}

/** Two rows, mirrored order — matches the Figma layout. */
export const laneRows: Lane[][] = [
  [laneDefs.boil, laneDefs.bowls, laneDefs.lilOnes, laneDefs.apps],
  [laneDefs.lilOnes, laneDefs.apps, laneDefs.bowls, laneDefs.boil],
]

export const angryClub = {
  banner: 'Join the Angry Club  →  10% off + free crab dip on your birthday',
}

export const reviews = [
  {
    quote:
      'Everyone was nice servers, hostess, manager even came out and greeted the table. Lobster was superb. Jambalaya was jumping. 10/10',
    location: 'Mesa, AZ',
  },
  {
    quote:
      'Everyone was nice servers, hostess, manager even came out and greeted the table. Lobster was superb. Jambalaya was jumping. 10/10',
    location: 'Mesa, AZ',
  },
  {
    quote:
      'Everyone was nice servers, hostess, manager even came out and greeted the table. Lobster was superb. Jambalaya was jumping. 10/10',
    location: 'Mesa, AZ',
  },
  {
    quote:
      'Everyone was nice servers, hostess, manager even came out and greeted the table. Lobster was superb. Jambalaya was jumping. 10/10',
    location: 'Mesa, AZ',
  },
]

import collageEverett from '../assets/images/collage-everett.jpg'
import collagePrescott05 from '../assets/images/collage-prescott-05.jpg'
import collagePrescott19 from '../assets/images/collage-prescott-19.jpg'
import collageG14 from '../assets/images/collage-g14.png'
import collageG20 from '../assets/images/collage-g20.png'
import collageGuest from '../assets/images/collage-guest.jpg'
import collageGuest2 from '../assets/images/collage-guest2.jpg'
import collageGuestChild from '../assets/images/collage-guest-child.jpg'

export const collage = [
  { src: collagePrescott19, alt: 'Guests celebrating with the crab mascot', rotate: -6 },
  { src: collageG14, alt: 'Family showing off saucy hands', rotate: 4 },
  { src: collagePrescott05, alt: 'A full table at a grand opening', rotate: -3 },
  { src: collageG20, alt: 'Cracking a crab claw at the table', rotate: 5 },
  { src: collageGuest, alt: 'Guest peeling shrimp', rotate: -4 },
  { src: collageGuest2, alt: 'Friends sharing a boil bag', rotate: 3 },
  { src: collageEverett, alt: 'Signed wood wall with balloon palm', rotate: -5 },
  { src: collageGuestChild, alt: 'Kid in a mardi gras mask holding crab legs', rotate: 6 },
]

export interface EventCardData {
  title: string
  body: string
  cta: string
  to: string
  image: string
  imageAlt: string
}

export const events = {
  title: 'Got A Crowd?',
  subtitle: "Twenty people or three hundred. We've fed both.",
  cards: [
    {
      title: 'Social Events',
      body: "Birthdays, reunions, team wins, or a Tuesday that got out of hand. We'll set the table and bring the bibs.",
      cta: 'Plan Your Event',
      to: '/events',
      image: collageEverett,
      imageAlt: 'Friends in crab bibs around a giant bowl of seafood boil',
    },
    {
      title: 'Corporate Events',
      body: 'The team dinner nobody scrolls through. Boils, baskets and a room that gets loud.',
      cta: 'Book For Work',
      to: '/events#corporate',
      image: collagePrescott19,
      imageAlt: 'A full table of coworkers enjoying a boil',
    },
    {
      title: 'Catering',
      body: 'We bring the boil to you. Bags, sauces and sides, ready to dump.',
      cta: 'Start A Catering Order',
      to: '/catering',
      image: collageGuest2,
      imageAlt: 'Guests sharing a catered seafood boil',
    },
  ] as EventCardData[],
}

export const footer = {
  columns: [
    {
      title: 'Menu',
      links: [
        { label: 'Start Your Order', to: '/menu' },
        { label: 'Allergens Chart', to: '/allergens' },
        { label: 'Gift Cards', to: '/gift-cards' },
      ],
    },
    {
      title: 'Visit',
      links: [
        { label: 'Locations', to: '/locations' },
        { label: 'Social Events', to: '/events' },
        { label: 'Corporate Events', to: '/events#corporate' },
        { label: 'Catering', to: '/catering' },
        { label: 'Reviews', to: '/reviews' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'Our Story', to: '/about' },
        { label: 'Blog', to: '/blog' },
        { label: 'Press', to: '/press' },
        { label: 'Partners', to: '/partners' },
        { label: 'FAQs', to: '/faqs' },
      ],
    },
  ],
  franchise: {
    title: 'Own An Angry Crab Shack',
    body: 'Seven states, one international location, and a lot of open territory.',
    cta: 'Franchise Info',
    to: '/franchise',
  },
  legal: [
    { label: 'Accessibility', to: '/accessibility' },
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms of Use', to: '/terms' },
  ],
  copyright: '© 2026 Angry Crab Shack. All Rights Reserved',
}
