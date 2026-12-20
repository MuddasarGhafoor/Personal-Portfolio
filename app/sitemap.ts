import type { MetadataRoute } from 'next';
import { privacyContent, siteConfig } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, lastModified: new Date() },
    { url: `${siteConfig.url}/privacy`, lastModified: new Date(privacyContent.updated) },
  ];
}
