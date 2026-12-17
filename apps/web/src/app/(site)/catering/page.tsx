import type { Metadata } from 'next';
import { CateringPageClient } from '@/components/catering-page-client';
import {
  ensurePageBySlug,
  getPublicPageSections,
  getPublicPageSeo,
  toCateringHeroContent,
  toCateringInquiryContent,
  toCateringMarqueeContent,
} from '@/lib/pages';
import { buildPageMetadata } from '@/lib/seo';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle, seoDescription } = await getPublicPageSeo('catering');
  return buildPageMetadata({
    title: seoTitle || 'Catering & Events',
    description:
      seoDescription ||
      'Rooted in tradition, served your way. Explore Samudhra catering menus and plan your private event.',
    path: '/catering',
  });
}

export default async function CateringPage() {
  let sections = await getPublicPageSections('catering');
  if (Object.keys(sections).length === 0) {
    await ensurePageBySlug('catering');
    sections = await getPublicPageSections('catering');
  }

  return (
    <CateringPageClient
      hero={toCateringHeroContent(sections['catering-hero'] ?? {})}
      marquee={toCateringMarqueeContent(sections['catering-marquee'] ?? {})}
      inquiry={toCateringInquiryContent(sections['catering-inquiry'] ?? {})}
    />
  );
}
