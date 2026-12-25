import type { Metadata } from 'next';
import { EventsPageClient } from '@/components/events/EventsPageClient';

export const metadata: Metadata = {
  title: 'Events — KGC eSummit',
  description:
    'Competitions, pitch finals, hardware buildathons, product teardowns, and founder showcases at KGC eSummit 2027.',
};

export default function EventsPage() {
  return <EventsPageClient />;
}
