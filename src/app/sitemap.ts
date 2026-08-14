import { source } from '@/lib/source';
import { siteUrl } from '@/lib/shared';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = source.getPages().map((page) => ({
    url: new URL(page.url, siteUrl).toString(),
    lastModified: new Date(),
  }));

  return [{ url: siteUrl, lastModified: new Date() }, ...pages];
}
