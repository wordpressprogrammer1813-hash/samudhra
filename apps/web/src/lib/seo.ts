import type { Metadata } from 'next';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://samudhra-fkuo.vercel.app';
const OG_IMAGE = '/images/samudhra-logo.png';

export function buildPageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
}): Metadata {
  const { title, description, path, absolute } = opts;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: 'Samudhra',
      title,
      description,
      url: path,
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: 'Samudhra — Contemporary Indian Dining',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
