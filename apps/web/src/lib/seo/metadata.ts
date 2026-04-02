import type { Metadata } from 'next';

import type { SeoImage } from '@/lib/content/derived-types';
import { getDefaultSeoImage, getSiteConfig, normalizeCanonicalPath } from '@/lib/content/derived-loaders';
import { getLaunchRuntimeConfig } from '@/lib/seo/runtime-config';

type BuildMetadataInput = {
  title: string;
  description: string;
  route: string;
  image?: SeoImage | null;
  type?: 'website' | 'article';
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
};

function buildOpenGraphImages(image: SeoImage | null | undefined) {
  if (!image) {
    return undefined;
  }

  return [
    {
      url: image.url,
      width: image.width,
      height: image.height,
      alt: image.alt,
    },
  ];
}

export async function buildRootMetadata(): Promise<Metadata> {
  const siteConfig = await getSiteConfig();
  const runtimeConfig = await getLaunchRuntimeConfig();
  const defaultImage = await getDefaultSeoImage();
  const description =
    'Website chính thức của Bệnh viện Y học Cổ truyền Nam Định: giới thiệu bệnh viện, tin tức, thông báo, công khai và thông tin thuốc.';

  return {
    metadataBase: new URL(runtimeConfig.siteUrl),
    title: {
      default: siteConfig.site.name,
      template: `%s | ${siteConfig.site.name}`,
    },
    description,
    applicationName: siteConfig.site.name,
    alternates: {
      canonical: '/',
    },
    openGraph: {
      type: 'website',
      title: siteConfig.site.name,
      description,
      url: '/',
      siteName: siteConfig.site.name,
      locale: 'vi_VN',
      images: buildOpenGraphImages(defaultImage),
    },
    twitter: {
      card: defaultImage ? 'summary_large_image' : 'summary',
      title: siteConfig.site.name,
      description,
      images: defaultImage ? [defaultImage.url] : undefined,
    },
    robots: {
      index: !runtimeConfig.noindex,
      follow: true,
    },
    icons: {
      icon: [
        { url: '/icons/favicon.svg', type: 'image/svg+xml' },
        { url: '/icons/icon.svg', type: 'image/svg+xml' },
      ],
      apple: [{ url: '/icons/apple-touch-icon.svg', type: 'image/svg+xml' }],
      shortcut: ['/icons/favicon.svg'],
    },
  };
}

export async function buildPageMetadata({
  title,
  description,
  route,
  image,
  type = 'website',
  noindex = false,
  publishedTime,
  modifiedTime,
}: BuildMetadataInput): Promise<Metadata> {
  const siteConfig = await getSiteConfig();
  const runtimeConfig = await getLaunchRuntimeConfig();
  const fallbackImage = await getDefaultSeoImage();
  const resolvedImage = image ?? fallbackImage;
  const canonicalRoute = normalizeCanonicalPath(route);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalRoute,
    },
    robots: {
      index: !runtimeConfig.noindex && !noindex,
      follow: true,
    },
    openGraph: {
      type,
      title,
      description,
      url: canonicalRoute,
      siteName: siteConfig.site.name,
      locale: 'vi_VN',
      publishedTime,
      modifiedTime,
      images: buildOpenGraphImages(resolvedImage),
    },
    twitter: {
      card: resolvedImage ? 'summary_large_image' : 'summary',
      title,
      description,
      images: resolvedImage ? [resolvedImage.url] : undefined,
    },
  };
}
