import type { DerivedPage, DerivedPost, OrganizationContact, SeoImage } from '@/lib/content/derived-types';
import { normalizeCanonicalPath } from '@/lib/content/derived-loaders';

type BreadcrumbItem = {
  name: string;
  path: string;
};

type OrganizationSchemaInput = {
  siteName: string;
  siteUrl: string;
  organizationType: string;
  medicalSpecialty: string;
  contact: OrganizationContact;
  logoUrl: string;
};

function toAbsoluteUrl(baseUrl: string, route: string): string {
  return new URL(normalizeCanonicalPath(route), baseUrl).toString();
}

function buildImageObject(image: SeoImage | null) {
  if (!image) {
    return undefined;
  }

  return {
    '@type': 'ImageObject',
    url: image.url,
    width: image.width,
    height: image.height,
  };
}

export function buildBreadcrumbJsonLd(baseUrl: string, items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(baseUrl, item.path),
    })),
  };
}

export function buildOrganizationJsonLd(input: OrganizationSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': input.organizationType,
    name: input.siteName,
    url: input.siteUrl,
    medicalSpecialty: input.medicalSpecialty,
    address: input.contact.address,
    telephone: input.contact.telephone,
    email: input.contact.email,
    sameAs: input.contact.website ? [input.contact.website] : undefined,
    logo: input.logoUrl,
  };
}

export function buildArticleJsonLd(
  baseUrl: string,
  organizationName: string,
  organizationLogoUrl: string,
  entry: DerivedPost | DerivedPage,
  description: string,
  image: SeoImage | null,
) {
  const published = 'date' in entry ? entry.date : undefined;
  const modified = 'modified' in entry ? entry.modified : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: entry.title,
    description,
    image: buildImageObject(image),
    datePublished: published,
    dateModified: modified ?? published,
    mainEntityOfPage: toAbsoluteUrl(baseUrl, entry.route),
    author: {
      '@type': 'Organization',
      name: organizationName,
    },
    publisher: {
      '@type': 'Organization',
      name: organizationName,
      logo: {
        '@type': 'ImageObject',
        url: organizationLogoUrl,
      },
    },
  };
}

export function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
