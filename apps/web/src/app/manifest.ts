import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Samudhra — Contemporary Indian Dining',
    short_name: 'Samudhra',
    description:
      'Tradition, reinterpreted. Contemporary Indian dining in New Jersey & New York.',
    start_url: '/',
    display: 'standalone',
    background_color: '#1d0506',
    theme_color: '#4d0f10',
    icons: [
      { src: '/images/samudhra-logo.png', sizes: '192x192', type: 'image/png' },
      { src: '/images/samudhra-logo.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
