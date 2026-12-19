import type { MetadataRoute } from 'next';
import {
  BRAND_LOGO_PATH,
  DEFAULT_DESCRIPTION,
  SITE_NAME,
} from '@/lib/seo';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: 'Noels Fish',
    description: DEFAULT_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#fdf2f7',
    theme_color: '#d80063',
    lang: 'en-KE',
    icons: [
      {
        src: BRAND_LOGO_PATH,
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: BRAND_LOGO_PATH,
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  };
}
