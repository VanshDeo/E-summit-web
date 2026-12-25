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
  href: '#home',
};

export const DEFAULT_PRIMARY_CTA: NavbarCta = {
  label: 'ACCESS SUMMIT',
  href: '#theme',
  variant: 'accent',
};

export const DEFAULT_SECONDARY_CTA: NavbarCta = {
  label: 'EXPLORE NOW',
  href: '#story',
  variant: 'outline',
};

export const DEFAULT_SUB_NAV_LINKS: SubNavItem[] = [
  { id: 'story', label: 'STORY', href: '#story' },
  { id: 'speakers-title', label: 'SPEAKERS', href: '#speakers-title' },
  { id: 'sponsors', label: 'SPONSORS', href: '#sponsors' },
];

export const DEFAULT_NAV_LINKS: NavLinkItem[] = [
  {
    id: 'home',
    index: '01',
    label: 'HOME',
    description: 'Apex of Audacity — Main stage and summit overview',
    href: '#home',
  },
  {
    id: 'theme',
    index: '02',
    label: 'THEME',
    description: 'The racing line, vision, and founder manifesto',
    href: '#theme',
  },
  {
    id: 'story',
    index: '03',
    label: 'STORY',
    description: 'Editorial moments from past summit editions',
    href: '#story',
  },
  {
    id: 'speakers-title',
    index: '04',
    label: 'SPEAKERS',
    description: 'Founders, operators, and venture partners on stage',
    href: '#speakers-title',
  },
  {
    id: 'sponsors',
    index: '05',
    label: 'SPONSORS',
    description: 'Past partners and ecosystem supporters',
    href: '#sponsors',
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
