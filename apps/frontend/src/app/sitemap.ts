import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/data';

/** The whole site is one page, see the canonical address in the routes. */
export default function sitemap(): MetadataRoute.Sitemap {
    return [{ url: siteUrl, changeFrequency: 'monthly', priority: 1 }];
}
