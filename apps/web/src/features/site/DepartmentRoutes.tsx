import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { StructuredData } from '@/components/seo/StructuredData';
import { getDepartmentPageBySlug, getDepartmentPages, getPublicSlug, getSiteConfig } from '@/lib/content/derived-loaders';
import { buildBreadcrumbJsonLd } from '@/lib/seo/json-ld';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { PageHero, RichContentView, SummaryGrid } from '@/features/site/SitePageTemplates';

const DEPARTMENTS_DESCRIPTION =
  'Danh mục chuyên khoa, phòng ban và đơn vị trọng điểm trong cấu trúc thông tin mới của Bệnh viện Y học Cổ truyền Nam Định.';

export async function generateDepartmentsHubMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'Chuyên khoa & Phòng ban',
    description: DEPARTMENTS_DESCRIPTION,
    route: '/chuyen-khoa',
  });
}

export async function renderDepartmentsHubPage() {
  const [pages, siteConfig] = await Promise.all([getDepartmentPages(), getSiteConfig()]);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(siteConfig.site.baseUrl, [
    { name: 'Trang chủ', path: '/' },
    { name: 'Chuyên khoa & Phòng ban', path: '/chuyen-khoa' },
  ]);

  return (
    <div className="page-shell__inner site-stack">
      <StructuredData data={breadcrumbJsonLd} id="breadcrumb-departments-jsonld" />

      <PageHero
        eyebrow="Cấu trúc tổ chức"
        title="Chuyên khoa & Phòng ban"
        description={DEPARTMENTS_DESCRIPTION}
        note="Các trang chi tiết dưới đây là shell định hướng nội dung để tiếp tục hoàn thiện ở giai đoạn dựng giao diện cốt lõi."
      />

      <SummaryGrid
        emptyMessage="Chưa có đơn vị để hiển thị."
        items={pages.map((page) => ({
          href: page.route,
          title: page.title,
          description: page.minimumContent.join(' · '),
          badge: page.group,
        }))}
        title="Danh sách đơn vị"
      />
    </div>
  );
}

export async function generateDepartmentStaticParams() {
  const pages = await getDepartmentPages();
  return pages.map((page) => ({ slug: getPublicSlug(page.slug) }));
}

export async function generateDepartmentDetailMetadata(slug: string): Promise<Metadata> {
  const page = await getDepartmentPageBySlug(slug);

  if (!page) {
    return buildPageMetadata({
      title: 'Chuyên khoa & Phòng ban',
      description: DEPARTMENTS_DESCRIPTION,
      route: '/chuyen-khoa',
      noindex: true,
    });
  }

  return buildPageMetadata({
    title: page.title,
    description: `Trang shell nội dung cho ${page.title} thuộc cấu trúc thông tin mới của Bệnh viện Y học Cổ truyền Nam Định.`,
    route: page.route,
    noindex: true,
  });
}

export async function renderDepartmentDetailPage(slug: string) {
  const [page, siteConfig] = await Promise.all([getDepartmentPageBySlug(slug), getSiteConfig()]);

  if (!page) {
    notFound();
  }

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(siteConfig.site.baseUrl, [
    { name: 'Trang chủ', path: '/' },
    { name: 'Chuyên khoa & Phòng ban', path: '/chuyen-khoa' },
    { name: page.title, path: page.route },
  ]);

  return (
    <div className="page-shell__inner site-stack">
      <StructuredData data={breadcrumbJsonLd} id={`breadcrumb-department-${page.slug}-jsonld`} />

      <PageHero
        eyebrow="Trang shell"
        title={page.title}
        description={`Trang này đã có route, metadata và breadcrumb để phục vụ SEO foundation. Nội dung chi tiết sẽ được hoàn thiện ở bước dựng giao diện và migrate nội dung.`}
        note="Route này đang để noindex cho đến khi có nội dung thật."
      />

      <RichContentView
        description="Tối thiểu cần hoàn thiện các nhóm nội dung sau:"
        emptyMessage="Nội dung chi tiết của đơn vị đang được hoàn thiện."
        meta={page.minimumContent}
        title={page.title}
      />
    </div>
  );
}
