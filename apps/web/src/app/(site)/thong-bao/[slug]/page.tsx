import type { Metadata } from 'next';

import {
  generatePostDetailMetadata,
  generatePostStaticParams,
  renderPostDetailPage,
} from '@/features/site/PostHubRoutes';

type NoticePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return generatePostStaticParams('/thong-bao');
}

export async function generateMetadata({ params }: NoticePageProps): Promise<Metadata> {
  const { slug } = await params;
  return generatePostDetailMetadata('/thong-bao', slug);
}

export default async function ThongBaoChiTietPage({ params }: NoticePageProps) {
  const { slug } = await params;
  return renderPostDetailPage('/thong-bao', slug);
}
