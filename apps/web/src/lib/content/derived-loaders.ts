import 'server-only';

import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { cache } from 'react';

import type {
  AssetShortlistsData,
  AttachmentItem,
  CategoriesData,
  DerivedPage,
  DerivedPost,
  DerivedSiteConfig,
  HomepageData,
  MediaManifestData,
  MediaManifestItem,
  NavigationData,
  OrganizationContact,
  PagesData,
  PlannedDepartmentPage,
  PostsData,
  RedirectsData,
  SeoImage,
} from '@/lib/content/derived-types';
import { POST_HUB_DEFINITIONS, STATIC_SITE_ROUTES } from '@/lib/content/site-definitions';

const DERIVED_DATA_ROOT = path.resolve(process.cwd(), '..', '..', 'data', 'derived');

async function readDerivedJson<T>(fileName: string): Promise<T> {
  const filePath = path.join(DERIVED_DATA_ROOT, fileName);
  const fileContents = await readFile(filePath, 'utf-8');
  return JSON.parse(fileContents) as T;
}

function normalizeRoute(route: string): string {
  const trimmed = route.trim();
  if (trimmed === '/' || trimmed === '') {
    return '/';
  }

  return `/${trimmed.replace(/^\/+|\/+$/g, '')}`;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function normalizeSlugKey(value: string): string {
  return safeDecode(value).normalize('NFC').toLowerCase();
}

function truncateDescription(value: string, maxLength = 180): string {
  const trimmed = value.replace(/\s+/g, ' ').trim();
  if (trimmed.length <= maxLength) {
    return trimmed;
  }

  return `${trimmed.slice(0, maxLength - 1).trimEnd()}…`;
}

function descriptionLooksLowSignal(value: string): boolean {
  const normalized = value.trim().toLowerCase();

  if (!normalized) {
    return true;
  }

  return (
    normalized.endsWith('.pdf') ||
    normalized.includes('_0001') ||
    /^\d+[\s_-]/.test(normalized) ||
    normalized.length < 40
  );
}

function buildFallbackDescription(title: string, suffix: string): string {
  return `${title} — ${suffix}`;
}

export const getSiteConfig = cache(async (): Promise<DerivedSiteConfig> =>
  readDerivedJson<DerivedSiteConfig>('site-config.json'),
);

export const getNavigation = cache(async (): Promise<NavigationData> =>
  readDerivedJson<NavigationData>('navigation.json'),
);

export const getHomepage = cache(async (): Promise<HomepageData> =>
  readDerivedJson<HomepageData>('homepage.json'),
);

export const getPostsData = cache(async (): Promise<PostsData> =>
  readDerivedJson<PostsData>('posts.json'),
);

export const getPagesData = cache(async (): Promise<PagesData> =>
  readDerivedJson<PagesData>('pages.json'),
);

export const getCategoriesData = cache(async (): Promise<CategoriesData> =>
  readDerivedJson<CategoriesData>('categories.json'),
);

export const getRedirectsData = cache(async (): Promise<RedirectsData> =>
  readDerivedJson<RedirectsData>('redirects.json'),
);

export const getAssetShortlists = cache(async (): Promise<AssetShortlistsData> =>
  readDerivedJson<AssetShortlistsData>('asset-shortlists.json'),
);

export const getMediaManifestData = cache(async (): Promise<MediaManifestData> =>
  readDerivedJson<MediaManifestData>('media-manifest.json'),
);

export const getAllPosts = cache(async (): Promise<DerivedPost[]> => {
  const postsData = await getPostsData();
  return [...postsData.items].sort(
    (left, right) => new Date(right.date).getTime() - new Date(left.date).getTime(),
  );
});

export const getAllLegacyPages = cache(async (): Promise<DerivedPage[]> => {
  const pagesData = await getPagesData();
  return [...pagesData.legacyPages]
    .filter((page) => page.status !== 'legacy-demo-ignore')
    .sort((left, right) => left.title.localeCompare(right.title, 'vi'));
});

export const getDepartmentPages = cache(async (): Promise<PlannedDepartmentPage[]> => {
  const pagesData = await getPagesData();
  return [...pagesData.plannedDepartmentPages].sort((left, right) => left.title.localeCompare(right.title, 'vi'));
});

export const getIntroPages = cache(async (): Promise<DerivedPage[]> => {
  const pages = await getAllLegacyPages();
  return pages.filter((page) => page.route.startsWith('/gioi-thieu/') && page.route !== '/gioi-thieu');
});

export const getContactPage = cache(async (): Promise<DerivedPage | null> => {
  const pages = await getAllLegacyPages();
  return pages.find((page) => page.route === '/lien-he') ?? null;
});

export const getLegacyPageBySlug = cache(async (slug: string): Promise<DerivedPage | null> => {
  const pages = await getIntroPages();
  const slugKey = normalizeSlugKey(slug);

  return pages.find((page) => normalizeSlugKey(page.slug) === slugKey) ?? null;
});

export const getDepartmentPageBySlug = cache(async (slug: string): Promise<PlannedDepartmentPage | null> => {
  const pages = await getDepartmentPages();
  const slugKey = normalizeSlugKey(slug);

  return pages.find((page) => normalizeSlugKey(page.slug) === slugKey) ?? null;
});

export const getPostsByHubRoute = cache(async (hubRoute: keyof typeof POST_HUB_DEFINITIONS) => {
  const posts = await getAllPosts();
  return posts.filter((post) => post.route.startsWith(`${hubRoute}/`));
});

export const getPostByHubRouteAndSlug = cache(
  async (hubRoute: keyof typeof POST_HUB_DEFINITIONS, slug: string): Promise<DerivedPost | null> => {
    const posts = await getPostsByHubRoute(hubRoute);
    const slugKey = normalizeSlugKey(slug);

    return posts.find((post) => normalizeSlugKey(post.slug) === slugKey) ?? null;
  },
);

export const getLatestPostsForHomepage = cache(async (limit = 6): Promise<DerivedPost[]> => {
  const posts = await getAllPosts();
  return posts.filter((post) => post.contentType !== 'Gallery').slice(0, limit);
});

export const getStaticRoutesForSitemap = cache(async (): Promise<string[]> => {
  const introPages = await getIntroPages();

  const routes = new Set<string>(STATIC_SITE_ROUTES);
  for (const page of introPages) {
    routes.add(page.route);
  }

  return [...routes].sort((left, right) => left.localeCompare(right, 'vi'));
});

export function getPublicSlug(slug: string): string {
  return safeDecode(slug);
}

export function getDisplayDescription(
  title: string,
  excerptText: string | null,
  contentText: string | null,
  fallbackSuffix: string,
): string {
  const contentCandidate = truncateDescription(contentText ?? '', 180);
  const excerptCandidate = truncateDescription(excerptText ?? '', 180);

  if (excerptCandidate && !descriptionLooksLowSignal(excerptCandidate)) {
    return excerptCandidate;
  }

  if (contentCandidate && !descriptionLooksLowSignal(contentCandidate)) {
    return contentCandidate;
  }

  return buildFallbackDescription(title, fallbackSuffix);
}

export function getSeoImageFromFeaturedMedia(
  featuredMedia: DerivedPost['featuredMedia'] | DerivedPage['featuredMedia'],
): SeoImage | null {
  if (!featuredMedia) {
    return null;
  }

  return {
    url: featuredMedia.sourceUrl,
    width: featuredMedia.width ?? undefined,
    height: featuredMedia.height ?? undefined,
    alt: featuredMedia.altText ?? featuredMedia.title ?? undefined,
  };
}

export const getDefaultSeoImage = cache(async (): Promise<SeoImage | null> => {
  const assetShortlists = await getAssetShortlists();
  const candidate = assetShortlists.sections.hero.find((item) => item.featuredMedia?.sourceUrl) ?? null;

  if (!candidate?.featuredMedia) {
    return null;
  }

  return getSeoImageFromFeaturedMedia(candidate.featuredMedia);
});

function extractMatch(pattern: RegExp, input: string): string | null {
  const match = input.match(pattern);
  return match?.[1]?.trim() ?? null;
}

function normalizeWebsite(value: string | null, fallbackWebsite: string): string {
  if (!value) {
    return fallbackWebsite;
  }

  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

export const getOrganizationContact = cache(async (): Promise<OrganizationContact> => {
  const contactPage = await getContactPage();
  const fallbackWebsite = (await getSiteConfig()).site.baseUrl;
  const sourceText = contactPage?.contentText ?? '';

  const address = extractMatch(/Địa chỉ:\s*(.+?)\s*Hotline:/i, sourceText);
  const telephone = extractMatch(/Hotline:\s*([^\s]+)/i, sourceText);
  const email = extractMatch(/Email:\s*([^\s]+)/i, sourceText);
  const website = normalizeWebsite(extractMatch(/Website:\s*([^\s]+)/i, sourceText), fallbackWebsite);

  return {
    address,
    telephone,
    email,
    website,
  };
});

export function getSitemapRoutesFromPosts(posts: DerivedPost[]): string[] {
  return posts.map((post) => normalizeRoute(post.route));
}

export function isIndexableDepartmentPage(page: PlannedDepartmentPage): boolean {
  return page.status !== 'planned-shell-required';
}

export function normalizeCanonicalPath(route: string): string {
  return normalizeRoute(route);
}

export const getAttachmentItemsByUrls = cache(async (urls: string[]): Promise<AttachmentItem[]> => {
  const mediaManifest = await getMediaManifestData();
  const mediaByUrl = new Map<string, MediaManifestItem>(
    mediaManifest.items.map((item) => [item.sourceUrl, item]),
  );

  return urls.map((url) => {
    const manifestItem = mediaByUrl.get(url);

    return {
      url,
      title:
        manifestItem?.title ??
        safeDecode(url.split('/').pop() ?? 'Tệp đính kèm').replace(/[-_]+/g, ' ').trim(),
      mimeType: manifestItem?.mimeType ?? null,
      assetKind: manifestItem?.assetKind ?? null,
      filesize: manifestItem?.filesize ?? null,
    };
  });
});

export const getAttachmentItemsByParentId = cache(async (parentId: number): Promise<AttachmentItem[]> => {
  const mediaManifest = await getMediaManifestData();

  return mediaManifest.items
    .filter((item) => item.postParent === parentId && item.assetKind !== 'image')
    .map((item) => ({
      url: item.sourceUrl,
      title: item.title ?? safeDecode(item.sourceUrl.split('/').pop() ?? 'Tệp đính kèm'),
      mimeType: item.mimeType,
      assetKind: item.assetKind,
      filesize: item.filesize,
    }));
});

export function formatFilesize(filesize: number | null): string | null {
  if (!filesize) {
    return null;
  }

  if (filesize >= 1024 * 1024) {
    return `${(filesize / (1024 * 1024)).toFixed(1)} MB`;
  }

  if (filesize >= 1024) {
    return `${Math.round(filesize / 1024)} KB`;
  }

  return `${filesize} B`;
}
