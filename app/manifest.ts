import type { MetadataRoute } from 'next';
import { dictionaries } from '@/lib/i18n/dictionaries';

const ICONS = '/assets/baralink-icons';

/**
 * Web app manifest: the name, colours and icons a phone uses when the site is added to the home
 * screen, and that search engines read to recognise the brand. French, the site's default.
 */
export default function manifest(): MetadataRoute.Manifest {
  const meta = dictionaries.fr.meta;
  return {
    id: '/',
    name: 'BaraLink',
    short_name: 'BaraLink',
    description: meta.description,
    lang: 'fr',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#1a1ae6',
    categories: ['business', 'lifestyle', 'productivity'],
    icons: [
      { src: `${ICONS}/android/android-launcher-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: `${ICONS}/android/android-playstore-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
      // full-bleed square with the mark inside the safe zone: launchers may crop it to any shape
      { src: `${ICONS}/android/android-playstore-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: `${ICONS}/ios/ios-appstore-1024.png`, sizes: '1024x1024', type: 'image/png', purpose: 'any' },
    ],
  };
}
