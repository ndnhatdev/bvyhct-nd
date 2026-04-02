import type { Metadata } from 'next';

import {
  generatePostDetailMetadata,
  generatePostStaticParams,
  renderPostDetailPage,
} from '@/features/site/PostHubRoutes';

type DrugInfoPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return generatePostStaticParams('/thong-tin-thuoc');
}

export async function generateMetadata({ params }: DrugInfoPageProps): Promise<Metadata> {
  const { slug } = await params;
  return generatePostDetailMetadata('/thong-tin-thuoc', slug);
}

export default async function ThongTinThuocChiTietPage({ params }: DrugInfoPageProps) {
  const { slug } = await params;
  return renderPostDetailPage('/thong-tin-thuoc', slug);
}
