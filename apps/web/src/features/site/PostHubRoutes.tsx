import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { StructuredData } from '@/components/seo/StructuredData';
import { SITE_LOGO_PATH } from '@/lib/brand';
import {
  getDisplayDescription,
  getPostByHubRouteAndSlug,
  getPostsByHubRoute,
  getPublicSlug,
  getSeoImageFromFeaturedMedia,
  getSiteConfig,
} from '@/lib/content/derived-loaders';
import { migrateRichContent } from '@/lib/content/content-migration';
import {
  type PostHubDefinition,
  type PostHubRoute,
  getPostHubDefinition,
} from '@/lib/content/site-definitions';
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo/json-ld';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { PageHero, RichContentView, SummaryGrid } from '@/features/site/SitePageTemplates';

function getHubDescription(definition: PostHubDefinition) {
  return definition.description;
}

export async function generatePostHubMetadata(
  route: PostHubRoute,
): Promise<Metadata> {
  const definition = getPostHubDefinition(route);

  return buildPageMetadata({
    title: definition.title,
    description: definition.description,
    route: definition.route,
  });
}

export async function renderPostHubPage(
  route: PostHubRoute,
) {
  const definition = getPostHubDefinition(route);
  const [posts, siteConfig] = await Promise.all([getPostsByHubRoute(route), getSiteConfig()]);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(siteConfig.site.baseUrl, [
    { name: 'Trang chủ', path: '/' },
    { name: definition.title, path: definition.route },
  ]);

  const items = posts.map((post) => ({
    href: post.route,
    title: post.title,
    description: getDisplayDescription(
      post.title,
      post.excerptText,
      post.contentText,
      definition.description,
    ),
    meta: new Date(post.date).toLocaleDateString('vi-VN'),
  }));

  return (
    <div className="page-shell__inner site-stack">
      <StructuredData data={breadcrumbJsonLd} id={`breadcrumb-${route}-jsonld`} />

      <PageHero
        eyebrow="Nội dung công khai"
        title={definition.title}
        description={getHubDescription(definition)}
      />

      <SummaryGrid emptyMessage="Chưa có nội dung để hiển thị." items={items} title={definition.title} />
    </div>
  );
}

export async function generatePostStaticParams(
  route: PostHubRoute,
) {
  const posts = await getPostsByHubRoute(route);
  return posts.map((post) => ({ slug: getPublicSlug(post.slug) }));
}

export async function generatePostDetailMetadata(
  route: PostHubRoute,
  slug: string,
): Promise<Metadata> {
  const definition = getPostHubDefinition(route);
  const post = await getPostByHubRouteAndSlug(route, slug);

  if (!post) {
    return buildPageMetadata({
      title: definition.title,
      description: definition.description,
      route: definition.route,
      noindex: true,
    });
  }

  const description = getDisplayDescription(post.title, post.excerptText, post.contentText, definition.description);
  const image = getSeoImageFromFeaturedMedia(post.featuredMedia);

  return buildPageMetadata({
    title: post.title,
    description,
    route: post.route,
    image,
    type: post.contentType === 'Gallery' ? 'website' : 'article',
    publishedTime: post.date,
    modifiedTime: post.modified,
  });
}

export async function renderPostDetailPage(
  route: PostHubRoute,
  slug: string,
) {
  const definition = getPostHubDefinition(route);
  const [post, siteConfig] = await Promise.all([getPostByHubRouteAndSlug(route, slug), getSiteConfig()]);

  if (!post) {
    notFound();
  }

  const migratedContent = await migrateRichContent(post);

  const description = getDisplayDescription(post.title, post.excerptText, post.contentText, definition.description);
  const image = getSeoImageFromFeaturedMedia(post.featuredMedia);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(siteConfig.site.baseUrl, [
    { name: 'Trang chủ', path: '/' },
    { name: definition.title, path: definition.route },
    { name: post.title, path: post.route },
  ]);
  const articleJsonLd =
    post.contentType === 'Gallery'
      ? null
      : buildArticleJsonLd(
          siteConfig.site.baseUrl,
          siteConfig.site.name,
          new URL(SITE_LOGO_PATH, siteConfig.site.baseUrl).toString(),
          post,
          description,
          image,
        );

  return (
    <div className="page-shell__inner site-stack">
      <StructuredData data={breadcrumbJsonLd} id={`breadcrumb-${route}-${post.id}-jsonld`} />
      {articleJsonLd ? (
        <StructuredData data={articleJsonLd} id={`article-${route}-${post.id}-jsonld`} />
      ) : null}

      <PageHero
        eyebrow={definition.title}
        title={post.title}
        description={description}
        note={`Xuất bản: ${new Date(post.date).toLocaleDateString('vi-VN')}`}
      />

      <RichContentView
        attachments={migratedContent.attachments}
        contentHtml={migratedContent.html}
        meta={[
          `Nhóm nội dung: ${post.contentType}`,
          `Ngày cập nhật: ${new Date(post.modified).toLocaleDateString('vi-VN')}`,
        ]}
        title={post.title}
      />
    </div>
  );
}
