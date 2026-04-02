import type { MetadataRoute } from 'next';

import { getAllPosts, getStaticRoutesForSitemap } from '@/lib/content/derived-loaders';
import { getLaunchRuntimeConfig } from '@/lib/seo/runtime-config';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const runtimeConfig = await getLaunchRuntimeConfig();
  if (runtimeConfig.noindex) {
    return [];
  }

  const staticRoutes = await getStaticRoutesForSitemap();
  const posts = await getAllPosts();

  const entries = [
    ...staticRoutes.map((route) => ({
      url: new URL(route, runtimeConfig.siteUrl).toString(),
      lastModified: new Date(),
    })),
    ...posts.map((post) => ({
      url: new URL(post.route, runtimeConfig.siteUrl).toString(),
      lastModified: new Date(post.modified || post.date),
    })),
  ];

  return entries;
}
