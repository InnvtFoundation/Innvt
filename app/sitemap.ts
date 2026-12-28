import type { MetadataRoute } from 'next';
import { phases, SITE_URL } from '@/lib/site-content';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: SITE_URL,
      lastModified: now,
      priority: 1,
    },
    ...phases.map((phase) => ({
      url: `${SITE_URL}${phase.href}`,
      lastModified: now,
      priority: 0.8,
    })),
  ];
}
