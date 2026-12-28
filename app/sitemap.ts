import type { MetadataRoute } from 'next';
import { publicRoutePaths, SITE_URL } from '@/lib/content/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return publicRoutePaths.map((path) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: now,
    priority: path === '/' ? 1 : path === '/technology' || path === '/products' || path === '/vision' ? 0.9 : 0.8,
  }));
}
