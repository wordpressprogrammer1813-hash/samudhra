import type { Metadata } from 'next';
import { DiningPageClient } from '@/components/dining-page-client';
import {
  ensurePageBySlug,
  getPublicPageSections,
  getPublicPageSeo,
  toDiningContactContent,
  toDiningGalleryContent,
  toDiningHeroContent,
  toDiningIntroContent,
  toDiningRegularsContent,
  toDiningRoomsContent,
} from '@/lib/pages';
import { buildPageMetadata } from '@/lib/seo';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle, seoDescription } = await getPublicPageSeo('dining');
  return buildPageMetadata({
    title: seoTitle || 'Dining & Lounge',
    description:
      seoDescription ||
      'Explore The Dining Room, The Lounge, Private Dining, and our Photo Gallery at Samudhra.',
    path: '/dining',
  });
}

export default async function DiningPage() {
  let sections = await getPublicPageSections('dining');
  if (Object.keys(sections).length === 0) {
    await ensurePageBySlug('dining');
    sections = await getPublicPageSections('dining');
  }

  return (
    <DiningPageClient
      hero={toDiningHeroContent(sections['dining-hero'] ?? {})}
      intro={toDiningIntroContent(sections['dining-intro'] ?? {})}
      rooms={toDiningRoomsContent(sections['dining-rooms'] ?? {}).rooms}
      regulars={toDiningRegularsContent(sections['dining-regulars'] ?? {})}
      gallery={toDiningGalleryContent(sections['dining-gallery'] ?? {}).images}
      contact={toDiningContactContent(sections['dining-contact'] ?? {})}
    />
  );
}
