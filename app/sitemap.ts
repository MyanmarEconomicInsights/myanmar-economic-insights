import type { MetadataRoute } from 'next';
import { CATEGORY_ORDER } from '@/lib/categories';
import { getPosts } from '@/lib/data';
import { FOCUS } from '@/lib/focus';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

/** Every public page in English, with its Burmese (/my) twin listed as an alternate language. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entry = (path: string, lastModified?: string, priority = 0.5): MetadataRoute.Sitemap[number] => ({
    url: SITE_URL + path,
    lastModified: lastModified ? new Date(lastModified) : new Date(),
    priority,
    alternates: { languages: { en: SITE_URL + path, my: SITE_URL + (path === '/' ? '/my' : `/my${path}`) } },
  });
  const posts = await getPosts(undefined, 1000).catch(() => []);
  return [
    entry('/', undefined, 1),
    entry('/daily', undefined, 0.8),
    entry('/weekly', undefined, 0.8),
    entry('/focus', undefined, 0.7),
    entry('/data', undefined, 0.7),
    entry('/about', undefined, 0.3),
    ...CATEGORY_ORDER.map((k) => entry(`/c/${k}`, undefined, 0.7)),
    ...FOCUS.map((f) => entry(`/focus/${f.key}`, undefined, 0.6)),
    ...posts.map((p) => entry(`/p/${p.slug}`, p.published_at, p.kind === 'weekly' ? 0.8 : 0.6)),
  ];
}
