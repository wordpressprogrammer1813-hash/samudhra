import type { Metadata } from 'next';
import { MenuPageClient } from '@/components/menu-page-client';
import {
  ensurePageBySlug,
  getPublicPageSections,
  getPublicPageSeo,
  toMenuCategoriesContent,
  toMenuHeroContent,
  toMenuIntroContent,
  toMenuReservationContent,
} from '@/lib/pages';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle, seoDescription } = await getPublicPageSeo('menu');
  return {
    title: seoTitle || 'The Menu - Samudhra',
    description: seoDescription || "Explore Samudhra's contemporary Indian menu: Signature Plates, Curries, Biryani & Rice, Weekend Thali, and From the Bar.",
  };
}

export default async function MenuPage() {
  let sections = await getPublicPageSections('menu');
  if (Object.keys(sections).length === 0) {
    await ensurePageBySlug('menu');
    sections = await getPublicPageSections('menu');
  }

  return (
    <MenuPageClient
      hero={toMenuHeroContent(sections['menu-hero'] ?? {})}
      intro={toMenuIntroContent(sections['menu-intro'] ?? {})}
      categories={toMenuCategoriesContent(sections['menu-categories'] ?? {}).categories}
      reservationCopy={toMenuReservationContent(sections['menu-reservation'] ?? {})}
    />
  );
}
