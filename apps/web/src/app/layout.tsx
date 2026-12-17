import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { Montserrat } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://samudhra-fkuo.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Samudhra — Contemporary Indian Dining',
    template: '%s | Samudhra',
  },
  description:
    'Tradition, reinterpreted. Contemporary Indian dining in New Jersey & New York — reserve a table or order online.',
  keywords: [
    'Indian restaurant',
    'contemporary Indian dining',
    'Samudhra',
    'fine dining',
    'New Jersey Indian restaurant',
    'New York Indian restaurant',
    'Indian catering',
    'private dining',
    'Indian food delivery',
  ],
  authors: [{ name: 'Samudhra' }],
  creator: 'Samudhra',
  publisher: 'Samudhra',
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Samudhra',
    title: 'Samudhra — Contemporary Indian Dining',
    description:
      'Tradition, reinterpreted. Contemporary Indian dining in New Jersey & New York.',
    images: [
      {
        url: '/images/samudhra-logo.png',
        width: 1200,
        height: 630,
        alt: 'Samudhra — Contemporary Indian Dining',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Samudhra — Contemporary Indian Dining',
    description:
      'Tradition, reinterpreted. Contemporary Indian dining in New Jersey & New York.',
    images: ['/images/samudhra-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#4d0f10',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="min-h-dvh font-sans antialiased">{children}</body>
    </html>
  );
}
