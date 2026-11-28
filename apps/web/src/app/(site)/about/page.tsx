import type { Metadata } from 'next';
import { AboutPageClient } from '@/components/about-page-client';

export const metadata: Metadata = {
  title: 'About Samudhra — Our Story & Team',
  description:
    'Discover Samudhra: our culinary heritage, chefs, locations, and frequently asked questions.',
};

export default function AboutPage() {
  return <AboutPageClient />;
}
