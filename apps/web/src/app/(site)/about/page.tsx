import type { Metadata } from 'next';
import { AboutPageClient } from '@/components/about-page-client';
import {
  ensurePageBySlug,
  getPublicPageSections,
  getPublicPageSeo,
  toAboutFaqContent,
  toAboutHeroContent,
  toAboutReadyContent,
  toAboutStoryContent,
  toAboutTeamContent,
} from '@/lib/pages';
import { buildPageMetadata } from '@/lib/seo';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle, seoDescription } = await getPublicPageSeo('about');
  return buildPageMetadata({
    title: seoTitle || 'About Samudhra — Our Story & Team',
    description:
      seoDescription ||
      'Discover Samudhra: our culinary heritage, chefs, locations, and frequently asked questions.',
    path: '/about',
  });
}

export default async function AboutPage() {
  let sections = await getPublicPageSections('about');
  if (Object.keys(sections).length === 0) {
    await ensurePageBySlug('about');
    sections = await getPublicPageSections('about');
  }

  return (
    <AboutPageClient
      hero={toAboutHeroContent(sections['about-hero'] ?? {})}
      story={toAboutStoryContent(sections['about-story'] ?? {})}
      team={toAboutTeamContent(sections['about-team'] ?? {})}
      ready={toAboutReadyContent(sections['about-ready'] ?? {})}
      faq={toAboutFaqContent(sections['about-faq'] ?? {})}
    />
  );
}
