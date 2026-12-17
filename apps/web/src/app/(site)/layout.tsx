import type { ReactNode } from 'react';
import { preload } from 'react-dom';
import { CustomCursor } from '@/components/custom-cursor';
import { MagneticButtons, ScrollProgress } from '@/components/micro-interactions';
import { SiteFooter, type FooterColumn } from '@/components/site-footer';
import { SiteHeader, type NavGroup } from '@/components/site-header';
import { SmoothScroll } from '@/components/smooth-scroll';
import { getPublicMenusByIds } from '@/lib/menus';
import { getPublicLayoutSettings, getPublicSiteSettings } from '@/lib/settings';

// ISR: regenerate at most once every 60s per path, instead of hitting
// Supabase on every single visit.
export const revalidate = 60;

const DEFAULT_NAV_GROUPS: NavGroup[] = [
  { label: 'Home', links: [{ label: 'Home', href: '/' }] },
  { label: 'Menu', links: [{ label: 'Menu', href: '/menu' }] },
  { label: 'Dining & Lounge', links: [{ label: 'Dining & Lounge', href: '/dining' }] },
  { label: 'Catering & Events', links: [{ label: 'Catering & Events', href: '/catering' }] },
  { label: 'Our Story', links: [{ label: 'Our Story', href: '/about' }] },
  { label: 'Contact', links: [{ label: 'Contact', href: '/contact' }] },
];

const DEFAULT_FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Our Menu',
    links: [
      { label: 'Food & Drinks', href: '/menu' },
      { label: 'Weekend Thali', href: '/menu#weekend-thali' },
    ],
  },
  {
    heading: 'Dining & Lounge',
    links: [
      { label: 'Dining Experience', href: '/dining' },
      { label: 'Photo Gallery', href: '/dining#gallery' },
    ],
  },
  {
    heading: 'Catering & Events',
    links: [
      { label: 'Catering Menu', href: '/catering' },
      { label: 'Event Inquiry', href: '/catering#inquiry' },
    ],
  },
  {
    heading: 'Our Story',
    links: [{ label: 'About Samudhra', href: '/about' }],
  },
  {
    heading: 'Contact',
    links: [
      { label: 'Location & Hours', href: '/contact' },
      { label: 'Contact Details', href: '/contact' },
    ],
  },
];

export default async function SiteLayout({ children }: { children: ReactNode }) {
  // Preload the location-gate diamond texture so it's fetched before CSSOM,
  // preventing it from being the late-discovered LCP element (4.4s → ~1s).
  preload('/images/diamond-pattern.png', { as: 'image', fetchPriority: 'high' });

  const [site, layout] = await Promise.all([getPublicSiteSettings(), getPublicLayoutSettings()]);
  const allMenuIds = [
    ...(layout.headerMenuId ? [layout.headerMenuId] : []),
    ...layout.footerMenuIds.filter((id): id is string => Boolean(id)),
  ];
  const menusById = await getPublicMenusByIds(allMenuIds);

  const headerMenu = layout.headerMenuId ? menusById.get(layout.headerMenuId) : undefined;
  const dbNavGroups: NavGroup[] = headerMenu
    ? headerMenu.items
        .map((item) => ({
          label: item.label,
          isGroup: item.children.length > 0,
          links:
            item.children.length > 0
              ? item.children.map((child) => ({ label: child.label, href: child.link }))
              : item.link
                ? [{ label: item.label, href: item.link }]
                : [],
        }))
        .filter((group) => group.links.length > 0)
    : [];

  const dbFooterColumns: FooterColumn[] = layout.footerMenuIds
    .map((id) => (id ? menusById.get(id) : undefined))
    .filter((menu): menu is NonNullable<typeof menu> => Boolean(menu))
    .map((menu) => ({
      heading: menu.name,
      links: menu.items.map((item) => ({ label: item.label, href: item.link })),
    }));

  const navGroups = dbNavGroups.length > 0 ? dbNavGroups : DEFAULT_NAV_GROUPS;
  const footerColumns = dbFooterColumns.length > 0 ? dbFooterColumns : DEFAULT_FOOTER_COLUMNS;
  const logoUrl = site.logoUrl || '/images/samudhra-logo.png';
  const tagline =
    site.tagline || 'Tradition, reinterpreted. A contemporary expression of Indian warmth.';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'Samudhra',
    description: tagline,
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://samudhra-fkuo.vercel.app',
    logo: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://samudhra-fkuo.vercel.app'}/images/samudhra-logo.png`,
    image: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://samudhra-fkuo.vercel.app'}/images/samudhra-logo.png`,
    servesCuisine: 'Indian',
    priceRange: '$$$',
    address: site.address
      ? { '@type': 'PostalAddress', streetAddress: site.address }
      : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SmoothScroll />
      <ScrollProgress />
      <MagneticButtons />
      <CustomCursor />
      <SiteHeader
        navGroups={navGroups}
        logoUrl={logoUrl}
        buttons={layout.headerButtons}
        address={site.address}
      />
      {children}
      <SiteFooter columns={footerColumns} logoUrl={logoUrl} tagline={tagline} />
    </>
  );
}
