import { GalleryCardItem, GalleryQuoteItem, SummitTransitionConfig } from '../types/gallery';

/**
 * Editorial E-Summit story gallery dataset.
 * Staggered spatial coordinates mirror the horizontal editorial rhythm from the reference video.
 */
export const DEFAULT_GALLERY_CARDS: GalleryCardItem[] = [
  {
    id: 'founders-walk',
    label: 'FOUNDERS WALK, 2024',
    title: 'Early Morning Arrivals',
    description:
      'Founders, builders, and student innovators arriving on campus before the main auditorium doors opened.',
    imageUrl:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=700&q=80',
    x: 90,
    yPercent: 4,
    width: 195,
    aspectRatio: '4 / 5',
    tier: 'ambient',
  },
  {
    id: 'pitch-gala',
    label: 'PITCH GALA, 2024',
    title: 'Startup Showcase Awards',
    description:
      'Celebrating the top student-led ventures recognized for breakthrough product execution and resilience.',
    imageUrl:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=700&q=80',
    x: 130,
    yPercent: 47,
    width: 245,
    aspectRatio: '4 / 4.4',
    tier: 'ambient',
  },
  {
    id: 'main-stage-hero',
    label: 'MAIN STAGE, 2025',
    title: 'Keynote Spotlight',
    description:
      'A packed auditorium as founders shared unfiltered lessons from zero-to-one product launches.',
    imageUrl:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1100&q=85',
    x: 525,
    yPercent: 28,
    width: 470,
    aspectRatio: '1 / 1',
    tier: 'hero',
  },
  {
    id: 'campus-mixer',
    label: 'CAMPUS MIXER, 2024',
    title: 'Outdoor Networking',
    description:
      'Unscripted courtyard conversations where co-founders met over coffee between afternoon panels.',
    imageUrl:
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=650&q=80',
    x: 1035,
    yPercent: 4,
    width: 185,
    aspectRatio: '4 / 4.6',
    tier: 'ambient',
  },
  {
    id: 'summit-edition',
    label: 'E-SUMMIT, 2025',
    title: 'The Innovation Arena',
    description:
      'High-energy fireside sessions and rapid-fire Q&A with venture partners and operators.',
    imageUrl:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=85',
    x: 1210,
    yPercent: 36,
    width: 325,
    aspectRatio: '1 / 1',
    tier: 'medium',
    badge: {
      number: '01',
      tag: 'E-SUMMIT',
    },
  },
  {
    id: 'venture-forum',
    label: 'VENTURE FORUM, 2025',
    title: 'Backstage Strategy',
    description:
      'Mentors reviewing pitch decks minutes before teams stepped under the spotlight.',
    imageUrl:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=650&q=80',
    x: 1620,
    yPercent: 8,
    width: 195,
    aspectRatio: '4 / 4.8',
    tier: 'ambient',
  },
  {
    id: 'fireside-chat',
    label: 'FIRESIDE, 2025',
    title: 'Builders & Operators',
    description:
      'Candid stories on navigating early pivots, raising seed rounds, and staying relentlessly customer-obsessed.',
    imageUrl:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=85',
    x: 1715,
    yPercent: 52,
    width: 245,
    aspectRatio: '4 / 4.6',
    tier: 'medium',
  },
  {
    id: 'builder-lab-tall',
    label: 'BUILDER LAB, 2026',
    title: 'Craft Over Noise',
    description:
      'Late-night prototyping sprints where ideas turned into live demos in under twenty-four hours.',
    imageUrl:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1050&q=85',
    x: 2070,
    yPercent: 5,
    width: 475,
    aspectRatio: '4 / 4.9',
    tier: 'hero',
  },
  {
    id: 'demo-day',
    label: 'DEMO DAY, 2025',
    title: 'Live Product Demos',
    description:
      'Finalists showcasing working hardware and AI prototypes directly to judges and early adopters.',
    imageUrl:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=650&q=80',
    x: 2685,
    yPercent: 5,
    width: 190,
    aspectRatio: '4 / 4.6',
    tier: 'ambient',
  },
  {
    id: 'closing-night',
    label: 'CLOSING NIGHT, 2025',
    title: 'After-Hours Summit',
    description:
      'Closing reflections as another cohort of founders left ready to ship their next big bet.',
    imageUrl:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=700&q=80',
    x: 2740,
    yPercent: 50,
    width: 225,
    aspectRatio: '4 / 4.8',
    tier: 'ambient',
  },
];

export const DEFAULT_GALLERY_QUOTES: GalleryQuoteItem[] = [
  {
    id: 'quote-start',
    beforeHighlight: "It doesn't matter where you start, it's ",
    highlight: 'how',
    afterHighlight: ' you build from there.',
    x: 525,
    yPercent: 4,
    maxWidth: 420,
    signatureVariant: 'first',
  },
  {
    id: 'quote-dream',
    beforeHighlight: 'Since day one, we have brought together ',
    highlight: 'fearless',
    afterHighlight:
      ' founders and builders who work tirelessly to turn bold ideas into reality.',
    x: 2070,
    yPercent: 72,
    maxWidth: 470,
    signatureVariant: 'second',
  },
];

export const DEFAULT_TRANSITION_CONFIG: SummitTransitionConfig = {
  leftTopWord: 'ON',
  leftBottomWord: 'STAGE',
  rightTopWord: 'OFF',
  rightBottomWord: 'STAGE',
  scriptWord: 'Ignite',
  leftImageUrl:
    'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=85',
  rightImageUrl:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=85',
  subtitle: 'Explore the two sides of E-Summit — keynotes in the spotlight and real conversations behind the scenes.',
};
