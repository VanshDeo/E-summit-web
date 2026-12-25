export interface AboutPartner {
  tier: string;
  name: string;
  tagline: string;
  href: string;
}

export const ABOUT_PARTNERS: {
  titlePartner: AboutPartner;
  supporting: AboutPartner[];
} = {
  titlePartner: {
    tier: 'TITLE PARTNER',
    name: 'MERIDIAN',
    tagline:
      'Backing student-led venture engineering and early hardware prototyping across campus cohorts.',
    href: '/#sponsors',
  },
  supporting: [
    {
      tier: 'PRINCIPAL PARTNER',
      name: 'NORTHSTAR',
      tagline:
        'Supporting founder fellowships, seed office hours, and pitch prize grants.',
      href: '/#sponsors',
    },
    {
      tier: 'TECHNICAL PARTNER',
      name: 'KESTREL LABS',
      tagline:
        'Providing embedded systems hardware benches, CAD tooling, and engineering jury mentors.',
      href: '/#sponsors',
    },
    {
      tier: 'CLOUD PARTNER',
      name: 'PULSEGRID',
      tagline:
        'Powering hackathon compute credits and real-time telemetry infrastructure.',
      href: '/#sponsors',
    },
  ],
};
