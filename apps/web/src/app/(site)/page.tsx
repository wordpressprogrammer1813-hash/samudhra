import type { Metadata } from 'next';
import { preload } from 'react-dom';
import { HeroSection } from '@/components/hero-section';
import { HomeSectionsClient } from '@/components/home-sections-client';
import { SignatureDishes } from '@/components/signature-dishes';
import {
  getPublicPageSections,
  getPublicPageSeo,
  toCateringEventsContent,
  toContactContent,
  toDiningLoungeContent,
  toHeroContent,
  toMenuShowcaseContent,
  toOurStoryContent,
  toWeekendThaliContent,
} from '@/lib/pages';
import { flattenMenuLinks, getPublicMenuById } from '@/lib/menus';
import { getPublicLocationGateSettings, getPublicSiteSettings } from '@/lib/settings';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle, seoDescription } = await getPublicPageSeo('home');
  return buildPageMetadata({
    title: seoTitle || 'Samudhra — Contemporary Indian Dining',
    description:
      seoDescription ||
      'Tradition, reinterpreted. Contemporary Indian dining in New Jersey & New York — reserve a table or order online.',
    path: '/',
    absolute: true,
  });
}

function str(value: string): string | undefined {
  return value || undefined;
}

export default async function HomePage() {
  const [sections, locationGate, site] = await Promise.all([
    getPublicPageSections('home'),
    getPublicLocationGateSettings(),
    getPublicSiteSettings(),
  ]);
  const hero = toHeroContent(sections['hero'] ?? {});

  // Explicit preload with direct href so Lighthouse can link the LCP image to this hint.
  // next/image's built-in preload uses imageSrcSet without href, which Lighthouse doesn't match.
  if (hero.backgroundImage) {
    preload(
      `/_next/image?url=${encodeURIComponent(hero.backgroundImage)}&w=640&q=75`,
      { as: 'image', fetchPriority: 'high' },
    );
  }

  const menu = toMenuShowcaseContent(sections['menu-showcase'] ?? {});
  const thali = toWeekendThaliContent(sections['weekend-thali'] ?? {});
  const dining = toDiningLoungeContent(sections['dining-lounge'] ?? {});
  const story = toOurStoryContent(sections['our-story'] ?? {});
  const catering = toCateringEventsContent(sections['catering-events'] ?? {});
  const contact = toContactContent(sections['contact'] ?? {});

  // Empty admin fields stay empty: each section hides what isn't filled in,
  // rather than falling back to hardcoded placeholder copy.
  const thaliFigures = Object.values(thali.figureImages).some(Boolean) ? thali.figureImages : undefined;

  const cateringCards = catering.cards.some((c) => c.image || c.titleLine1)
    ? catering.cards
    : undefined;

  const contactLocations = contact.locations.some((loc) => loc.name) ? contact.locations : undefined;

  const gateMenu = locationGate.menuId ? await getPublicMenuById(locationGate.menuId) : null;
  const gateNavLinks = gateMenu ? flattenMenuLinks(gateMenu.items) : undefined;

  return (
    <main>
      {/* 01. Hero Section */}
      <HeroSection
        eyebrow={hero.eyebrow}
        titleLine1={hero.titleLine1}
        titleLine2={hero.titleLine2}
        subtitle={hero.subtitle}
        backgroundImage={hero.backgroundImage}
        backgroundVideo={hero.backgroundVideo}
        actions={hero.actions}
      />

      {/* 02. Signature Dishes */}
      <SignatureDishes
        eyebrow={menu.eyebrow}
        heading={menu.heading}
        body={menu.body}
        starImage={menu.starImage}
        ctaLabel={menu.ctaLabel}
        ctaHref={menu.ctaHref}
        cards={menu.cards}
      />

      {/* 03-07. Generated Sections & Interactive Dialogs */}
      <HomeSectionsClient
        weekendThali={{
          eyebrow: str(thali.eyebrow),
          titleLine1: str(thali.titleLine1),
          titleLine2: str(thali.titleLine2),
          description: str(thali.description),
          reserveLabel: str(thali.reserveLabel),
          reserveHref: str(thali.reserveHref),
          menuLabel: str(thali.menuLabel),
          menuHref: str(thali.menuHref),
          plateImage: str(thali.plateImage),
          figureImages: thaliFigures,
        }}
        diningLounge={{
          eyebrow: str(dining.eyebrow),
          heading: str(dining.heading),
          intro: str(dining.intro),
          rows: dining.rows.some((row) => row.title) ? dining.rows : undefined,
        }}
        ourStory={{
          kicker: str(story.kicker),
          heading: str(story.heading),
          quote: str(story.quote),
          body: str(story.body),
          ctaLabel: str(story.ctaLabel),
          ctaHref: str(story.ctaHref),
          image: str(story.image),
        }}
        cateringEvents={{
          eyebrow: str(catering.eyebrow),
          headingLine1: str(catering.headingLine1),
          headingLine2: str(catering.headingLine2),
          headingLine3: str(catering.headingLine3),
          description: str(catering.description),
          cards: cateringCards,
        }}
        contact={{
          eyebrow: str(contact.eyebrow),
          heading: str(contact.heading),
          intro: str(contact.intro),
          reserveCtaLabel: str(contact.reserveCtaLabel),
          reserveCtaHref: str(contact.reserveCtaHref),
          orderCtaLabel: str(contact.orderCtaLabel),
          orderCtaHref: str(contact.orderCtaHref),
          locations: contactLocations,
        }}
        locationGate={{
          enabled: locationGate.enabled !== false,
          logoUrl: str(site.logoUrl ?? ''),
          cards: locationGate.cards,
          navLinks: gateNavLinks,
          socialLinks: locationGate.socialLinks,
        }}
      />
    </main>
  );
}
