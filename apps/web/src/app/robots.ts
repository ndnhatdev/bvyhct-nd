import type { MetadataRoute } from 'next';

import { getLaunchRuntimeConfig } from '@/lib/seo/runtime-config';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const runtimeConfig = await getLaunchRuntimeConfig();
  const sitemap = new URL('/sitemap.xml', runtimeConfig.siteUrl).toString();
  const noIndex = runtimeConfig.noindex;

  if (noIndex) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
      host: runtimeConfig.siteUrl,
      sitemap,
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
    ],
    host: runtimeConfig.siteUrl,
    sitemap,
  };
}
