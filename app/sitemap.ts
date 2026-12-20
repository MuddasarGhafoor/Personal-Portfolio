import type { MetadataRoute } from 'next';
import { privacyContent } from '@/content/privacy';
import { siteConfig } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, lastModified: new Date() },
    { url: `${siteConfig.url}/privacy`, lastModified: new Date(privacyContent.updated) },
  ];
}
