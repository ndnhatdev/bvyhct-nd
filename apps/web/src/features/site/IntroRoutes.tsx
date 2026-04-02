import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { StructuredData } from '@/components/seo/StructuredData';
import { SITE_LOGO_PATH } from '@/lib/brand';
import {
  getDisplayDescription,
  getIntroPages,
  getLegacyPageBySlug,
  getPublicSlug,
  getSeoImageFromFeaturedMedia,
  getSiteConfig,
} from '@/lib/content/derived-loaders';
import { migrateRichContent } from '@/lib/content/content-migration';
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo/json-ld';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { PageHero, RichContentView, SummaryGrid } from '@/features/site/SitePageTemplates';

const ABOUT_DESCRIPTION =
  'Giới thiệu lịch sử hình thành, định hướng phát triển và những dấu mốc quan trọng của Bệnh viện Y học Cổ truyền Nam Định.';

export async function generateIntroHubMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'Giới thiệu',
    description: ABOUT_DESCRIPTION,
    route: '/gioi-thieu',
  });
}

export async function renderIntroHubPage() {
  const [pages, siteConfig] = await Promise.all([getIntroPages(), getSiteConfig()]);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(siteConfig.site.baseUrl, [
    { name: 'Trang chủ', path: '/' },
    { name: 'Giới thiệu', path: '/gioi-thieu' },
  ]);

  return (
    <div className="page-shell__inner site-stack">
      <StructuredData data={breadcrumbJsonLd} id="breadcrumb-intro-hub-jsonld" />
      <PageHero eyebrow="Giới thiệu" title="Giới thiệu bệnh viện" description={ABOUT_DESCRIPTION} />
      <SummaryGrid
        emptyMessage="Chưa có trang giới thiệu."
        items={pages.map((page) => ({
          href: page.route,
          title: page.title,
          description: getDisplayDescription(page.title, page.excerptText, page.contentText, ABOUT_DESCRIPTION),
        }))}
        title="Trang giới thiệu"
      />
    </div>
  );
}

export async function generateIntroStaticParams() {
  const pages = await getIntroPages();
  return pages.map((page) => ({ slug: getPublicSlug(page.slug) }));
}

export async function generateIntroDetailMetadata(slug: string): Promise<Metadata> {
  const page = await getLegacyPageBySlug(slug);

  if (!page) {
    return buildPageMetadata({
      title: 'Giới thiệu',
      description: ABOUT_DESCRIPTION,
      route: '/gioi-thieu',
      noindex: true,
    });
  }

  return buildPageMetadata({
    title: page.title,
    description: getDisplayDescription(page.title, page.excerptText, page.contentText, ABOUT_DESCRIPTION),
    route: page.route,
    image: getSeoImageFromFeaturedMedia(page.featuredMedia),
    type: 'article',
  });
}

export async function renderIntroDetailPage(slug: string) {
  const [page, siteConfig] = await Promise.all([getLegacyPageBySlug(slug), getSiteConfig()]);

  if (!page) {
    notFound();
  }

  const migratedContent = await migrateRichContent(page);

  const description = getDisplayDescription(page.title, page.excerptText, page.contentText, ABOUT_DESCRIPTION);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(siteConfig.site.baseUrl, [
    { name: 'Trang chủ', path: '/' },
    { name: 'Giới thiệu', path: '/gioi-thieu' },
    { name: page.title, path: page.route },
  ]);
  const articleJsonLd = buildArticleJsonLd(
    siteConfig.site.baseUrl,
    siteConfig.site.name,
    new URL(SITE_LOGO_PATH, siteConfig.site.baseUrl).toString(),
    page,
    description,
    getSeoImageFromFeaturedMedia(page.featuredMedia),
  );

  return (
    <div className="page-shell__inner site-stack">
      <StructuredData data={breadcrumbJsonLd} id={`breadcrumb-intro-${page.id}-jsonld`} />
      <StructuredData data={articleJsonLd} id={`article-intro-${page.id}-jsonld`} />

      <PageHero eyebrow="Giới thiệu" title={page.title} description={description} />
      <RichContentView attachments={migratedContent.attachments} contentHtml={migratedContent.html} title={page.title} />
    </div>
  );
}
