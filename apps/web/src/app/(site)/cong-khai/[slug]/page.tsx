import type { Metadata } from 'next';

import {
  generatePostDetailMetadata,
  generatePostStaticParams,
  renderPostDetailPage,
} from '@/features/site/PostHubRoutes';

type PublicDisclosurePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return generatePostStaticParams('/cong-khai');
}

export async function generateMetadata({ params }: PublicDisclosurePageProps): Promise<Metadata> {
  const { slug } = await params;
  return generatePostDetailMetadata('/cong-khai', slug);
}

export default async function CongKhaiChiTietPage({ params }: PublicDisclosurePageProps) {
  const { slug } = await params;
  return renderPostDetailPage('/cong-khai', slug);
}
