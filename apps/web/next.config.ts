import { readFile } from 'node:fs/promises';
import path from 'node:path';

import type { NextConfig } from 'next';

type RedirectsFile = {
  items: Array<{
    from: string;
    to: string;
    statusCode: number;
  }>;
};

const repoRoot = path.resolve(process.cwd(), '..', '..');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
  outputFileTracingRoot: repoRoot,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'benhvienyhoccotruyennd.com',
        pathname: '/wp-content/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    const redirectsPath = path.join(repoRoot, 'data', 'derived', 'redirects.json');
    const redirectsContents = await readFile(redirectsPath, 'utf-8');
    const redirectsFile = JSON.parse(redirectsContents) as RedirectsFile;

    const redirectEntries = redirectsFile.items.flatMap((redirect) => {
      if (redirect.from === '/') {
        return [
          {
            source: redirect.from,
            destination: redirect.to,
            permanent: redirect.statusCode === 301,
          },
        ];
      }

      const normalized = redirect.from.replace(/\/+$/, '');
      const withSlash = redirect.from.endsWith('/') ? redirect.from : `${redirect.from}/`;

      return [
        {
          source: normalized,
          destination: redirect.to,
          permanent: redirect.statusCode === 301,
        },
        {
          source: withSlash,
          destination: redirect.to,
          permanent: redirect.statusCode === 301,
        },
      ];
    });

    const deduped = new Map<string, { source: string; destination: string; permanent: boolean }>();
    for (const entry of redirectEntries) {
      deduped.set(`${entry.source}=>${entry.destination}`, entry);
    }

    return [...deduped.values()];
  },
};

export default nextConfig;
