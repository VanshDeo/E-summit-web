import type { Metadata } from 'next';
import { AboutPageClient } from '@/components/about/AboutPageClient';

export const metadata: Metadata = {
  title: 'About Us — KGC eSummit',
  description:
    'Get to know the team, leadership, commitment, history, and partners behind KGC eSummit.',
};

export default function AboutPage() {
  return <AboutPageClient />;
}
