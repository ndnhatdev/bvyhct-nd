import 'server-only';

import { cache } from 'react';

import type {
  AttachmentItem,
  DerivedPage,
  DerivedPost,
  MigratedRichContent,
  RedirectRule,
} from '@/lib/content/derived-types';
import {
  getAllLegacyPages,
  getAllPosts,
  getAttachmentItemsByParentId,
  getAttachmentItemsByUrls,
  getRedirectsData,
} from '@/lib/content/derived-loaders';

type ContentEntry = DerivedPost | DerivedPage;

const LEGACY_HOSTS = new Set(['benhvienyhoccotruyennd.com', 'www.benhvienyhoccotruyennd.com', '01.wnet.vn']);
const LEGACY_BASE_URL = 'https://benhvienyhoccotruyennd.com';

const DEPARTMENT_LINK_MAP: Record<string, string> = {
  'Ban Giám đốc đương nhiệm': '/chuyen-khoa/ban-giam-doc',
  'Ban giám đốc đương nhiệm': '/chuyen-khoa/ban-giam-doc',
  'Phòng Tài chính – Kế toán': '/chuyen-khoa/phong-tai-chinh-ke-toan',
  'Phòng Kế hoạch Tổng hợp': '/chuyen-khoa/phong-ke-hoach-tong-hop',
  'Phòng Điều dưỡng': '/chuyen-khoa/phong-dieu-duong',
  'Phòng Hành chính – Tổ chức': '/chuyen-khoa/phong-hanh-chinh-to-chuc',
  'Khoa Nội': '/chuyen-khoa/khoa-noi',
  'Khoa Ngoại': '/chuyen-khoa/khoa-ngoai',
  'Khoa Nhi – Thận': '/chuyen-khoa/khoa-nhi-than',
  'Khoa Châm cứu': '/chuyen-khoa/khoa-cham-cuu',
  'Khoa Phụ': '/chuyen-khoa/khoa-phu',
  'Khoa Phục hồi chức năng': '/chuyen-khoa/khoa-phuc-hoi-chuc-nang',
};

function stripHtml(input: string): string {
  return input.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function extractAttribute(attributes: string, attributeName: string): string | null {
  const match = attributes.match(new RegExp(`\\b${attributeName}="([^"]*)"`, 'i'));
  return match?.[1] ?? null;
}

function removeUnsafeAttributes(attributes: string): string {
  return attributes
    .replace(/\s(?:class|style|id|tabindex|loading|decoding|srcset|sizes|fetchpriority)="[^"]*"/gi, '')
    .replace(/\son[a-z-]+="[^"]*"/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeWhitespace(html: string): string {
  return html.replace(/\r/g, '').replace(/\n{3,}/g, '\n\n');
}

function normalizeUploadsUrl(url: string): string {
  return url
    .replace(/^http:\/\/01\.wnet\.vn/i, LEGACY_BASE_URL)
    .replace(/^https?:\/\/01\.wnet\.vn/i, LEGACY_BASE_URL)
    .replace(/^http:\/\/benhvienyhoccotruyennd\.com/i, LEGACY_BASE_URL);
}

function isUploadsUrl(url: string): boolean {
  return /\/wp-content\/uploads\//i.test(url);
}

function hasUnsafeScheme(url: string): boolean {
  return /^(?:javascript|data|vbscript):/i.test(url.trim());
}

function buildRedirectMap(rules: RedirectRule[], entries: ContentEntry[]) {
  const map = new Map<string, string>();

  for (const rule of rules) {
    map.set(rule.from, rule.to);
    map.set(`${LEGACY_BASE_URL}${rule.from}`, rule.to);
  }

  for (const entry of entries) {
    map.set(entry.legacyPath, entry.route);
    map.set(entry.legacyUrl, entry.route);
  }

  return map;
}

function resolveLegacyUrl(url: string, redirectMap: Map<string, string>, anchorText?: string): string {
  if (hasUnsafeScheme(url)) {
    return '#';
  }

  const normalizedUrl = normalizeUploadsUrl(url);

  if (isUploadsUrl(normalizedUrl)) {
    return normalizedUrl;
  }

  const anchorTextNormalized = anchorText?.replace(/\s+/g, ' ').trim();
  if (
    anchorTextNormalized &&
    /^https?:\/\/01\.wnet\.vn\/?$/i.test(url) &&
    DEPARTMENT_LINK_MAP[anchorTextNormalized]
  ) {
    return DEPARTMENT_LINK_MAP[anchorTextNormalized];
  }

  if (redirectMap.has(normalizedUrl)) {
    return redirectMap.get(normalizedUrl) ?? normalizedUrl;
  }

  try {
    const parsed = new URL(normalizedUrl, LEGACY_BASE_URL);
    if (!LEGACY_HOSTS.has(parsed.hostname)) {
      return normalizedUrl;
    }

    if (redirectMap.has(parsed.pathname)) {
      return redirectMap.get(parsed.pathname) ?? normalizedUrl;
    }

    if (isUploadsUrl(parsed.pathname)) {
      return new URL(parsed.pathname, LEGACY_BASE_URL).toString();
    }

    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return normalizedUrl;
  }
}

function isDisposableShareUrl(url: string): boolean {
  return (
    /^whatsapp:\/\//i.test(url) ||
    /enteryour@addresshere\.com/i.test(url) ||
    /facebook\.com\/sharer\.php/i.test(url) ||
    /twitter\.com\/share/i.test(url) ||
    /pinterest\.com\/pin\/create\/button/i.test(url) ||
    /plus\.google\.com\/share/i.test(url) ||
    /linkedin\.com\/shareArticle/i.test(url)
  );
}

function collectAttachmentUrls(html: string, fallbackUrls: string[]): string[] {
  const uploadLinks = [...html.matchAll(/href="([^"]+\/wp-content\/uploads\/[^">]+)"/gi)].map((match) =>
    normalizeUploadsUrl(match[1]),
  );

  const normalizedFallbackUrls = fallbackUrls
    .map(normalizeUploadsUrl)
    .filter((url) => isUploadsUrl(url) && !hasUnsafeScheme(url));

  return [...new Set([...normalizedFallbackUrls, ...uploadLinks])];
}

const getMigrationContext = cache(async () => {
  const [redirectsData, posts, pages] = await Promise.all([
    getRedirectsData(),
    getAllPosts(),
    getAllLegacyPages(),
  ]);

  return {
    redirectMap: buildRedirectMap(redirectsData.items, [...posts, ...pages]),
  };
});

export const migrateRichContent = cache(async (entry: ContentEntry): Promise<MigratedRichContent> => {
  const { redirectMap } = await getMigrationContext();

  let html = normalizeWhitespace(entry.contentHtml);
  html = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  html = html.replace(/<style[\s\S]*?<\/style>/gi, '');
  html = html.replace(/<img\b([^>]*)src="https:\/\/static\.xx\.fbcdn\.net\/images\/emoji\.php[^"]*"([^>]*)alt="([^"]*)"([^>]*)>/gi, '$3');

  html = html.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (match, attributes, innerHtml) => {
    const href = extractAttribute(attributes, 'href');
    if (!href) {
      return match;
    }

    if (isDisposableShareUrl(href)) {
      return '';
    }

    const label = stripHtml(innerHtml);
    const rewrittenHref = resolveLegacyUrl(href, redirectMap, label);
    const cleanedAttributes = removeUnsafeAttributes(attributes)
      .replace(/\bhref="[^"]*"/gi, '')
      .trim();
    const isExternalFile = isUploadsUrl(rewrittenHref);
    const rel = isExternalFile ? ' rel="noreferrer" target="_blank"' : '';
    const extraAttributes = cleanedAttributes ? ` ${cleanedAttributes}` : '';

    return `<a href="${rewrittenHref}"${rel}${extraAttributes}>${innerHtml}</a>`;
  });

  html = html.replace(/<img\b([^>]*)>/gi, (match, attributes) => {
    const src = extractAttribute(attributes, 'src');
    if (!src) {
      return '';
    }

    const rewrittenSrc = resolveLegacyUrl(src, redirectMap);
    const alt = extractAttribute(attributes, 'alt') ?? '';
    const width = extractAttribute(attributes, 'width');
    const height = extractAttribute(attributes, 'height');

    const dimensionAttrs = [
      width ? ` width="${width}"` : '',
      height ? ` height="${height}"` : '',
    ].join('');

    return `<img src="${rewrittenSrc}" alt="${alt}"${dimensionAttrs} />`;
  });

  html = html.replace(/<iframe\b([^>]*)><\/iframe>/gi, (match, attributes) => {
    const src = extractAttribute(attributes, 'src');
    if (!src || hasUnsafeScheme(src)) {
      return '';
    }

    const normalizedSrc = normalizeUploadsUrl(src);
    if (!/^https:\/\/www\.google\.com\/maps\/embed/i.test(normalizedSrc)) {
      return '';
    }

    const width = extractAttribute(attributes, 'width') ?? '800';
    const height = extractAttribute(attributes, 'height') ?? '300';
    return `<iframe src="${normalizedSrc}" width="${width}" height="${height}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  });

  html = html.replace(/\s(?:class|style|id|tabindex|loading|decoding|srcset|sizes|fetchpriority)="[^"]*"/gi, '');
  html = html.replace(/\son[a-z-]+="[^"]*"/gi, '');
  html = html.replace(/<div>\s*(?:<a[^>]*>\s*<\/a>\s*)+<\/div>/gi, '');
  html = html.replace(/<span>\s*<\/span>/gi, '');
  html = html.replace(/<div>\s*<\/div>/gi, '');
  html = html.replace(/<p>\s*<\/p>/gi, '');

  const attachmentUrls = collectAttachmentUrls(html, 'attachmentUrls' in entry ? entry.attachmentUrls : []);
  const [urlAttachments, parentAttachments] = await Promise.all([
    getAttachmentItemsByUrls(attachmentUrls),
    getAttachmentItemsByParentId(entry.id),
  ]);
  const attachments = [
    ...new Map(
      [...urlAttachments, ...parentAttachments]
        .filter((item) => item.assetKind !== 'image')
        .map((item) => [item.url, item]),
    ).values(),
  ];

  return {
    html,
    attachments,
  };
});

export function isAttachmentRenderable(attachment: AttachmentItem): boolean {
  return Boolean(attachment.url);
}
