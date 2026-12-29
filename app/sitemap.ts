import type { MetadataRoute } from 'next'
import { getSiteUrl } from '@/src/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()

  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date('2026-12-29'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
