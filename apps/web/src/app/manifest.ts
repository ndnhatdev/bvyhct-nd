import type { MetadataRoute } from 'next';

import { getSiteConfig } from '@/lib/content/derived-loaders';

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const siteConfig = await getSiteConfig();

  return {
    name: siteConfig.site.name,
    short_name: 'BVYHCT ND',
    description:
      'Website chính thức của Bệnh viện Y học Cổ truyền Nam Định với thông tin công khai và nội dung phục vụ người bệnh.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F7F1E8',
    theme_color: '#123C36',
    icons: [
      {
        src: '/icons/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/icons/apple-touch-icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}
