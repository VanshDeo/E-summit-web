export interface NavbarBrand {
  topLine: string;
  bottomLine: string;
  href: string;
}

export interface NavbarCta {
  label: string;
  href: string;
}

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface NavbarCrest {
  caption: string;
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
  bottomLine: 'ESUMMIT',
  href: '#home',
};

export const DEFAULT_CTA: NavbarCta = {
  label: 'EXPLORE',
  href: '#story',
};

export const DEFAULT_NAV_LINKS: NavLinkItem[] = [
  {
    id: 'home',
    label: 'HOME',
    href: '#home',
    image: '/images/nav-home.jpg',
    imageAlt: 'Founder silhouette framed by Petronas green and white architectural column',
  },
  {
    id: 'story',
    label: 'STORY',
    href: '#story',
    image: '/images/nav-events.jpg',
    imageAlt: 'Minimalist pitch amphitheater with Petronas green linear lighting',
  },
  {
    id: 'vision',
    label: 'VISION',
    href: '#story',
    image: '/images/nav-speakers.jpg',
    imageAlt: 'Precision matte black hardware chassis with Petronas green optical line',
  },
  {
    id: 'gallery',
    label: 'GALLERY',
    href: '#story',
    image: '/images/nav-schedule.jpg',
    imageAlt: 'Frosted quartz and carbon-fiber award reflecting Petronas green light',
  },
];

export const DEFAULT_CREST: NavbarCrest = {
  caption: 'KGC ESUMMIT · APEX OF AUDACITY',
};

export const DEFAULT_ENQUIRIES: NavbarEnquiries = {
  label: 'Partnerships and queries',
  email: 'contact@kgcesummit.org',
  href: 'mailto:contact@kgcesummit.org',
};

export const DEFAULT_SOCIALS: NavbarSocial[] = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'X', href: 'https://x.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
];
