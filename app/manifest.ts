import type { MetadataRoute } from 'next'
import { BUSINESS } from '@/lib/site-data'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BUSINESS.name,
    short_name: BUSINESS.shortName,
    description: BUSINESS.tagline,
    start_url: '/',
    display: 'standalone',
    background_color: '#160f0a',
    theme_color: '#160f0a',
    lang: 'ar',
    dir: 'rtl',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  }
}
