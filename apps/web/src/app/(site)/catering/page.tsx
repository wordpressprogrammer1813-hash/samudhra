import type { Metadata } from 'next';
import { CateringPageClient } from '@/components/catering-page-client';

export const metadata: Metadata = {
  title: 'Catering & Events — Samudhra',
  description:
    'Rooted in tradition, served your way. Explore Samudhra catering menus and plan your private event.',
};

export default function CateringPage() {
  return <CateringPageClient />;
}
