import type { Metadata } from 'next';
import { ContactPageClient } from '@/components/contact-page-client';
import {
  ensurePageBySlug,
  getPublicPageSections,
  getPublicPageSeo,
  toContactDirectionsContent,
  toContactHeroContent,
  toContactTakeawayContent,
} from '@/lib/pages';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle, seoDescription } = await getPublicPageSeo('contact');
  return {
    title: seoTitle || 'Contact & Reservations — Samudhra',
    description: seoDescription || 'Reserve a table, get directions to our New Jersey and New York locations, or order takeaway online.',
  };
}

export default async function ContactPage() {
  let sections = await getPublicPageSections('contact');
  if (Object.keys(sections).length === 0) {
    await ensurePageBySlug('contact');
    sections = await getPublicPageSections('contact');
  }

  return (
    <ContactPageClient
      hero={toContactHeroContent(sections['contact-hero'] ?? {})}
      directions={toContactDirectionsContent(sections['contact-directions'] ?? {})}
      takeaway={toContactTakeawayContent(sections['contact-takeaway'] ?? {})}
    />
  );
}
