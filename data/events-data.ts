export interface EventBenefit {
  number: string;
  title: string;
  description: string;
}

export interface EventTrackHighlight {
  id: string;
  eyebrow: string;
  badgeTag: string;
  displayWord: string;
  title: string;
  description: string;
  ctaLabel: string;
  image: string;
  imagePosition: 'left' | 'right';
}

export interface EventCardItem {
  id: string;
  category: string;
  date: string;
  displayTitle: string;
  title: string;
  grant: string;
  teamSize: string;
  venue: string;
  summary: string;
  image: string;
}

export interface EventGallerySlide {
  id: string;
  image: string;
  caption: string;
  quote: string;
  author: string;
}

export const EVENT_BENEFITS: EventBenefit[] = [
  {
    number: '01',
    title: 'Venture Pitch Access',
    description:
      'Step directly onto the main auditorium stage for twelve-minute live decks and unit-economics Q&A in front of active seed partners — zero filler, direct feedback.',
  },
  {
    number: '02',
    title: 'Priority Demo Bays',
    description:
      'Get dedicated showcase benches, lab power, and closed-door founder office hours alongside touring operators and technical mentors throughout all three days.',
  },
  {
    number: '03',
    title: '₹8.5L Prize & Grants',
    description:
      'Compete for non-dilutive cash grants, cloud compute credits, and hardware prototyping sponsorships distributed across four flagship competition tracks.',
  },
];

export const EVENT_HIGHLIGHTS: EventTrackHighlight[] = [
  {
    id: 'three-sixty-pitch',
    eyebrow: 'Flagship Track',
    badgeTag: 'KGC / PITCH',
    displayWord: '/ VENTURE',
    title: 'Shape the future of campus ventures',
    description:
      'Pitch working products, defend customer retention, and earn equity-free seed grants.',
    ctaLabel: 'Inspect pitch rules',
    image: '/images/events/event-pitch.jpg',
    imagePosition: 'left',
  },
  {
    id: 'hardware-sprint',
    eyebrow: 'Engineering Sprint',
    badgeTag: 'KGC / LABS',
    displayWord: '/ BUILD',
    title: 'Twenty-four-hour robotics and AI buildathon',
    description:
      'Move from CAD schematic to live bench demonstration with hardware mentors and oscilloscope bays on site.',
    ctaLabel: 'Explore buildathon',
    image: '/images/events/event-hardware.jpg',
    imagePosition: 'right',
  },
];

export const EVENT_CAROUSEL_ITEMS: EventCardItem[] = [
  {
    id: 'venture-pitch',
    category: 'FLAGSHIP',
    date: '16 OCT 2027',
    displayTitle: 'VENTURE PITCH 2027',
    title: 'Flagship Venture Pitch: From campus prototype to seed term sheet',
    grant: '₹4,00,000',
    teamSize: '1–4 Founders',
    venue: 'Main Auditorium',
    summary:
      'Six shortlisted teams present a twelve-minute product demonstration and live diligence defense in front of early-stage venture partners.',
    image: '/images/events/event-pitch.jpg',
  },
  {
    id: 'hardware-buildathon',
    category: 'ENGINEERING',
    date: '17 OCT 2027',
    displayTitle: 'ROBO BUILDATHON',
    title: 'Hardware Buildathon: Autonomous systems under 24-hour constraints',
    grant: '₹2,00,000',
    teamSize: '2–4 Engineers',
    venue: 'Mechatronics Bay',
    summary:
      'Student engineering squads build and test embedded hardware prototypes overnight with bench power supplies, parts stock, and faculty mentors.',
    image: '/images/events/event-hardware.jpg',
  },
  {
    id: 'product-teardown',
    category: 'PRODUCT',
    date: '17 OCT 2027',
    displayTitle: 'PRODUCT TEARDOWN',
    title: 'Product Teardown: Redesigning live enterprise onboarding flows',
    grant: '₹1,50,000',
    teamSize: '2–3 Builders',
    venue: 'Studio Hall B',
    summary:
      'Teams audit a real production SaaS flow, uncover activation friction, and ship a working interactive prototype in forty-eight hours.',
    image: '/images/events/event-teardown.jpg',
  },
  {
    id: 'capital-sim',
    category: 'FINANCE',
    date: '18 OCT 2027',
    displayTitle: 'CAPITAL ALLOCATION',
    title: 'Capital Allocation Sim: Live multi-round portfolio diligence game',
    grant: '₹1,00,000',
    teamSize: '2 Analysts',
    venue: 'Seminar Room 204',
    summary:
      'Participants manage a simulated seed fund across three market cycles, negotiating valuation caps, pro-rata rights, and follow-on reserves.',
    image: '/images/nav-schedule.jpg',
  },
  {
    id: 'founder-clinic',
    category: 'MENTORSHIP',
    date: '18 OCT 2027',
    displayTitle: 'OPERATOR CLINIC',
    title: 'Behind the green door: 1-on-1 pricing and GTM teardowns',
    grant: 'Office Hours',
    teamSize: 'Open to Pass Holders',
    venue: 'Boardrooms A–D',
    summary:
      'Twenty-minute closed-door reviews with visiting CTOs and product leaders covering enterprise pricing, instrumentation, and first-hire decisions.',
    image: '/images/about/about-impact.jpg',
  },
  {
    id: 'demo-night',
    category: 'SHOWCASE',
    date: '18 OCT 2027',
    displayTitle: 'DEMO NIGHT',
    title: 'After-hours Demo Bay: Live hardware and AI builds on the floor',
    grant: 'Audience Choice',
    teamSize: 'All Finalists',
    venue: 'Innovation Complex',
    summary:
      'Open expo floor where student builders demonstrate live products directly to alumni operators, angel investors, and fellow attendees.',
    image: '/images/about/about-drops.jpg',
  },
];

export const EVENT_GALLERY_SLIDES: EventGallerySlide[] = [
  {
    id: 'slide-1',
    image: '/images/about/about-drops.jpg',
    caption: 'Main Auditorium — Keynote Finals',
    quote:
      "It's become a way of building. KGC E-Summit makes student teams ship real products under real pressure.",
    author: 'Rohan Kulkarni · Past Track Winner',
  },
  {
    id: 'slide-2',
    image: '/images/events/event-hero.jpg',
    caption: 'Paddock Control — Stage Operations',
    quote:
      'Having seed investors interrogate our actual unit economics on stage changed how we priced our product the next morning.',
    author: 'Ananya Deshmukh · Jury Partner',
  },
  {
    id: 'slide-3',
    image: '/images/about/about-join.jpg',
    caption: 'Mechatronics Bay — Overnight Buildathon',
    quote:
      'Twenty-four hours with real lab instruments and hardware mentors beats six months of isolated slide-deck competitions.',
    author: 'Vikramaditya Nair · Buildathon Lead',
  },
  {
    id: 'slide-4',
    image: '/images/about/about-commitment.jpg',
    caption: 'Innovation Courtyard — Founder Mixer',
    quote:
      'Every co-founder and early angel conversation we needed happened between the afternoon panels on the campus floor.',
    author: 'Meera Subramanian · Visiting Operator',
  },
];

export const EVENT_PARTNERS_ROW = [
  'MERIDIAN',
  'NORTHSTAR',
  'KESTREL LABS',
  'PULSEGRID',
  'CANOPY',
  'VERTEX',
];
