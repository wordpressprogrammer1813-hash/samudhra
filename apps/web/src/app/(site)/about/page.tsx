import type { Metadata } from 'next';
import { AboutPageClient } from '@/components/about-page-client';
import {
  ensurePageBySlug,
  getPublicPageSections,
  toAboutFaqContent,
  toAboutHeroContent,
  toAboutReadyContent,
  toAboutStoryContent,
  toAboutTeamContent,
} from '@/lib/pages';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'About Samudhra — Our Story & Team',
  description:
    'Discover Samudhra: our culinary heritage, chefs, locations, and frequently asked questions.',
};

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
