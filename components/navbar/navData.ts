export interface NavbarBrand {
  topLine: string;
  bottomLine: string;
  subLine: string;
  href: string;
}

export interface NavbarCta {
  label: string;
  href: string;
  variant?: 'accent' | 'outline';
}

export interface SubNavItem {
  id: string;
  label: string;
  href: string;
}

export interface NavLinkItem {
  id: string;
  index: string;
  label: string;
  description: string;
  href: string;
}

export interface NavbarEnquiries {
  label: string;
  email: string;
  href: string;
}

export interface NavbarSocial {
  label: string;
  href: string;
}

export const DEFAULT_BRAND: NavbarBrand = {
  topLine: 'KGC',
  bottomLine: 'E-SUMMIT',
  subLine: 'APEX OF AUDACITY · 2027',
  href: '/',
};

export const DEFAULT_PRIMARY_CTA: NavbarCta = {
  label: 'ABOUT US',
  href: '/about',
  variant: 'accent',
};

export const DEFAULT_SECONDARY_CTA: NavbarCta = {
  label: 'EVENTS',
  href: '/events',
  variant: 'outline',
};

export const DEFAULT_SUB_NAV_LINKS: SubNavItem[] = [
  { id: 'about', label: 'ABOUT', href: '/about' },
  { id: 'events', label: 'EVENTS', href: '/events' },
  { id: 'story', label: 'STORY', href: '/#story' },
  { id: 'speakers-title', label: 'SPEAKERS', href: '/#speakers-title' },
];

export const DEFAULT_NAV_LINKS: NavLinkItem[] = [
  {
    id: 'home',
    index: '01',
    label: 'HOME',
    description: 'Apex of Audacity — Main stage and summit overview',
    href: '/',
  },
  {
    id: 'about',
    index: '02',
    label: 'ABOUT US',
    description: 'Get to know the team, standards, and partners behind KGC E-Summit',
    href: '/about',
  },
  {
    id: 'events',
    index: '03',
    label: 'EVENTS',
    description: 'Competitions, pitch finals, hardware sprints, and workshops',
    href: '/events',
  },
  {
    id: 'story',
    index: '04',
    label: 'STORY',
    description: 'Editorial moments from past summit editions',
    href: '/#story',
  },
  {
    id: 'speakers-title',
    index: '05',
    label: 'SPEAKERS',
    description: 'Founders, operators, and venture partners on stage',
    href: '/#speakers-title',
  },
];

export const DEFAULT_ENQUIRIES: NavbarEnquiries = {
  label: 'Partnerships & Enquiries',
  email: 'contact@kgcesummit.org',
  href: 'mailto:contact@kgcesummit.org',
};

export const DEFAULT_SOCIALS: NavbarSocial[] = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'X', href: 'https://x.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
];
